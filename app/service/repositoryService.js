const {
	createRepository: createRepositoryRecord,
	updateRepository,
	listRepositoriesByProjectId,
	findRepositoryById,
	findRepositoryByFullName,
	findRepositoryByIdForUser,
	findUnassignedRepositoryByInstallationAndGithub,
	findUnassignedRepositoryByInstallationAndGithubForUser,
	listUnassignedRepositoriesByInstallationIdForUser,
	listAllRepositoriesByInstallationIdForUser,
	findRepositoryInProject,
	deleteRepositoryFromProject,
	deleteRepositoryByInstallationAndGithub,
	disconnectRepositoriesByInstallationId,
	deleteRepositoriesByInstallationId,
	REPOSITORY_COLUMNS,
} = require("../models/Repository");
const { deleteGeneratedDocumentsByRepository } = require("../models/GeneratedDocument");
const { deleteDocumentationConfigByRepository } = require("../models/DocumentationConfig");
const { findProjectAccess } = require("../models/Project");
const {
	findGitHubInstallationById,
	findGitHubInstallationByIdForUser,
	createGitHubInstallationPlaceholder,
  upsertGitHubInstallation,
	suspendGitHubInstallation,
	deleteGitHubInstallation,
} = require("../models/GitHubInstallation");
const { withTransaction } = require("../config/database");
const logger = require("../utils/logger");

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const parseInteger = (value) => {
	const parsed = Number.parseInt(value, 10);
	return Number.isInteger(parsed) ? parsed : null;
};

const isValidUUID = (id) => {
	const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
	return id && uuidRegex.test(String(id));
};

const normalizeRepositoryInput = (payload = {}) => ({
	repositoryId: payload.repositoryId ?? payload.repository_id,
	installationId: parseInteger(payload.installationId ?? payload.installation_id),
	githubRepoId: parseInteger(payload.githubRepoId ?? payload.github_repo_id ?? payload.id),
	fullName:
		payload.fullName ??
		payload.full_name ??
		((payload.owner?.login || payload.owner) && payload.name
			? `${payload.owner?.login || payload.owner}/${payload.name}`
			: undefined),
	defaultBranch: payload.defaultBranch ?? payload.default_branch,
	isPrivate: payload.isPrivate ?? payload.is_private ?? payload.private,
});

const ensureUserOwnsInstallation = async ({ installationId, userId, queryFn }) => {
	if (!isValidUUID(userId)) {
		return;
	}

	const installation = await findGitHubInstallationByIdForUser(
		{ installationId, userId },
		queryFn
	);

	if (!installation) {
		throw createHttpError("Repository installation is not accessible", 403);
	}
};

const ensureProjectAccessForUser = async ({ projectId, userId, queryFn }) => {
	if (!isValidUUID(userId)) {
		return;
	}

	const project = await findProjectAccess({ projectId, userId }, queryFn);
	if (!project) {
		throw createHttpError("Project not found", 404);
	}
};

const validateRepositoryIdentity = (normalized) => {
	if (!normalized.installationId || !normalized.githubRepoId || !normalized.fullName) {
		throw createHttpError(
			"installation_id, github_repo_id and full_name are required for repository creation",
			400
		);
	}
};

const deriveAccountLoginFromRepositories = (repositories = [], installationId) => {
	for (const repo of repositories) {
		const fullName = repo?.full_name ?? repo?.fullName;
		if (typeof fullName === "string" && fullName.includes("/")) {
			const [owner] = fullName.split("/");
			if (owner && owner.trim().length > 0) {
				return owner.trim();
			}
		}
	}

	return `installation-${installationId}`;
};

const ensureInstallationExistsForIntegration = async ({
	installationId,
	repositories,
	queryFn = undefined,
}) => {
	if (!installationId) {
		return null;
	}

	const existingInstallation = await findGitHubInstallationById(
		{ installationId },
		queryFn
	);

	if (existingInstallation) {
		return existingInstallation;
	}

	return createGitHubInstallationPlaceholder(
		{
			installationId,
			accountLogin: deriveAccountLoginFromRepositories(repositories, installationId),
			accountType: "User",
		},
		queryFn
	);
};

const checkIsRepositorySupported = (payload) => {
	const languages = payload.language_percentages || payload.languagePercentages || payload.languages;

	// A missing / non-object field means the language data was never fetched — pipeline error.
	if (!languages || typeof languages !== 'object' || Array.isArray(languages)) {
		logger.warn(`No language_percentages field for repository: ${payload.full_name} (pipeline error)`);
		return false;
	}

	const entries = Object.entries(languages);

	// An empty map is valid: the repository simply has no code yet.
	if (entries.length === 0) {
		logger.info(`Repository ${payload.full_name} has no languages (empty repo) — marking as unsupported`);
		return false;
	}

	let totalValue = 0;
	let supportedValue = 0;
	let neutralValue = 0;
	const supportedList = new Set(["python", "javascript", "java", "c++", "cpp", "c"]);
	const neutralList = new Set([
		"css",
		"scss",
		"sass",
		"less",
		"stylus",
		"html",
		"xml",
		"json",
		"yaml",
		"markdown",
		"mdx",
		"svg",
	]);

	logger.info(`Repo ${payload.full_name} has languages: ${JSON.stringify(languages)}`);

	for (const [lang, val] of entries) {
		let numVal;
		if (typeof val === 'string') {
			numVal = Number.parseFloat(val.replace(/[^0-9.]/g, ''));
		} else {
			numVal = Number(val);
		}

		if (Number.isNaN(numVal) || numVal <= 0) continue;

		// Clean up the language string to remove any terminal tree characters or emojis
		const cleanLang = lang.replace(/[^a-zA-Z+]/g, '').toLowerCase();

		// Exclude non-indexable asset/markup languages from the support ratio.
		if (neutralList.has(cleanLang)) {
			neutralValue += numVal;
			continue;
		}

		totalValue += numVal;

		if (supportedList.has(cleanLang)) {
			supportedValue += numVal;
		}
	}

	if (totalValue === 0) {
		logger.info(`Repository ${payload.full_name}: only non-indexable languages detected — marking as unsupported`);
		return false;
	}

	const ratio = supportedValue / totalValue;
	const isSupported = ratio >= 0.30;

	logger.info(`Repository ${payload.full_name} language support checked. Indexable ratio: ${(ratio * 100).toFixed(2)}%, Supported: ${isSupported}`);

	return isSupported;
};

const createOrUpdateUnassignedRepository = async ({ payload, queryFn = undefined }) => {
	const normalized = normalizeRepositoryInput(payload);
	validateRepositoryIdentity(normalized);

	const isSupported = checkIsRepositorySupported(payload);

	const existing = await findUnassignedRepositoryByInstallationAndGithub({
		githubRepoId: normalized.githubRepoId,
		queryFn,
	});

	if (existing) {
		return updateRepository({
			repositoryId: existing.id,
			installationId: normalized.installationId,
			fullName: normalized.fullName,
			defaultBranch: normalized.defaultBranch,
			isPrivate: normalized.isPrivate,
			isSupported,
			status: payload.status || "pending",
			lastSyncedAt: new Date(),
			queryFn,
		});
	}

	return createRepositoryRecord({
		projectId: null,
		installationId: normalized.installationId,
		githubRepoId: normalized.githubRepoId,
		fullName: normalized.fullName,
		defaultBranch: normalized.defaultBranch,
		isPrivate: normalized.isPrivate,
		isSupported,
		status: payload.status || "pending",
		lastSyncedAt: new Date(),
		queryFn,
	});
};

const createRepository = async ({ payload, queryFn }) => {
	return createOrUpdateUnassignedRepository({ payload, queryFn });
};

const VALID_STATUS_TRANSITIONS = {
	pending: ["indexing"],
	indexing: ["generating"],
	generating: ["indexed"],
	// allow re-entry from any state back to pending (e.g. on uninstall / reset)
	indexed: [],
	uninstalled: [],
};

const VALID_STATUSES = new Set(Object.keys(VALID_STATUS_TRANSITIONS));

/**
 * Update a repository's status, enforcing valid state transitions.
 * Called by the backend queue consumer when indexing/multi-agent phases report progress.
 *
 * `repoId` may be either a platform UUID or a GitHub full_name ("owner/repo")
 * depending on what the publishing service has available at that point.
 *
 * @param {{ repoId: string, status: string }} params
 * @returns {Promise<Object>} Updated repository row
 */
const updateRepositoryStatus = async ({ repoId, status }) => {
	if (!repoId) {
		throw createHttpError("repoId is required", 400);
	}

	if (!VALID_STATUSES.has(status)) {
		throw createHttpError(
			`Invalid status '${status}'. Must be one of: ${[...VALID_STATUSES].join(", ")}`,
			400
		);
	}

	// Accept either a UUID (platform id) or a full_name string ("owner/repo")
	const existing = isValidUUID(repoId)
		? await findRepositoryById(repoId)
		: await findRepositoryByFullName(repoId);

	if (!existing) {
		throw createHttpError(`Repository not found for identifier: ${repoId}`, 404);
	}

	const currentStatus = existing.status;
	const allowedNext = VALID_STATUS_TRANSITIONS[currentStatus] ?? [];

	if (!allowedNext.includes(status)) {
		throw createHttpError(
			`Invalid transition: '${currentStatus}' → '${status}'. Allowed from '${currentStatus}': [${allowedNext.join(", ") || "none"}]`,
			409
		);
	}

	logger.info(
		{ repoId: existing.id, fullName: existing.full_name, currentStatus, newStatus: status },
		"[updateRepositoryStatus] Transitioning repository status"
	);

	return updateRepository({ repositoryId: existing.id, status });
};

const syncRepositoriesForIntegration = async ({ installationId, repositories, removedRepositoryIds = [], userId, queryFn = undefined }) => {
	if (!Array.isArray(repositories) || (repositories.length === 0 && removedRepositoryIds.length === 0)) {
		throw createHttpError("repositories or removedRepositoryIds must be non-empty arrays", 400);
	}

	logger.info(`Syncing ${repositories.length} repositories and removing ${removedRepositoryIds.length} for installation ${installationId}`);

	// Validate userId is a proper UUID (prevent GitHub integer IDs from causing DB errors)
	let validUserId = isValidUUID(userId) ? userId : null;

	const performSync = async (txQueryFn) => {
		if (installationId !== undefined && repositories.length > 0) {
			const firstRepo = repositories[0];
			let accountLogin = null;
			let accountType = "User";

			if (firstRepo.owner) {
				accountLogin = firstRepo.owner.login || firstRepo.owner.name;
				accountType = firstRepo.owner.type || "User";
			} else if (firstRepo.full_name || firstRepo.fullName) {
				const fullName = firstRepo.full_name || firstRepo.fullName;
				accountLogin = fullName.split('/')[0];
			}

			await upsertGitHubInstallation({
				installationId,
				userId: validUserId,
				accountLogin,
				accountType,
			}, txQueryFn);
		}

		const normalizedRepositories = repositories.map((repository) => {
			const repositoryPayload = { ...repository };
			if (installationId !== undefined && repositoryPayload.installation_id === undefined) {
				repositoryPayload.installation_id = installationId;
			}
			return repositoryPayload;
		});

		const parsedInstallationId = parseInteger(
			installationId ?? normalizedRepositories[0]?.installation_id ?? normalizedRepositories[0]?.installationId
		);

		await ensureInstallationExistsForIntegration({
			installationId: parsedInstallationId,
			repositories: normalizedRepositories,
			queryFn: txQueryFn,
		});

		const results = [];
		for (const repositoryPayload of normalizedRepositories) {
			const repository = await createOrUpdateUnassignedRepository({
				payload: repositoryPayload,
				queryFn: txQueryFn,
			});
			results.push(repository);
		}

		for (const githubRepoIdStr of removedRepositoryIds) {
			const githubRepoId = parseInteger(githubRepoIdStr);
			if (githubRepoId) {
				await deleteRepositoryByInstallationAndGithub({
					installationId: parsedInstallationId,
					githubRepoId,
				}, txQueryFn);
				logger.info(`Deleted repository with github ID ${githubRepoId} from installation ${parsedInstallationId}`);
			}
		}

		return results;
	};

	// If a transaction/query function is already provided, use it. Otherwise, wrap in a new transaction.
	if (queryFn) {
		return performSync(queryFn);
	}
	return withTransaction(performSync);
};

const addRepositoryToProject = async ({ projectId, payload, userId, queryFn = undefined }) => {
	const normalized = normalizeRepositoryInput(payload);
	const requestedStatus = payload.status || "pending";
	const isMain = payload.isMain;
	const validUserId = isValidUUID(userId) ? userId : null;

	if (normalized.repositoryId) {
		const existingRepository = validUserId
			? await findRepositoryByIdForUser(
					{ repositoryId: normalized.repositoryId, userId: validUserId },
					queryFn
			  )
			: await findRepositoryById(normalized.repositoryId, queryFn);
		if (!existingRepository) {
			throw createHttpError("Repository not found", 404);
		}

		if (normalized.installationId && existingRepository.installation_id !== normalized.installationId) {
			throw createHttpError("Repository installation mismatch", 400);
		}

		if (existingRepository.project_id && existingRepository.project_id !== projectId) {
			throw createHttpError("Repository is already assigned to another project", 409);
		}

		return updateRepository({
			repositoryId: normalized.repositoryId,
			projectId,
			isMain,
			queryFn,
		});
	}

	if (normalized.installationId && normalized.githubRepoId) {
		await ensureUserOwnsInstallation({
			installationId: normalized.installationId,
			userId: validUserId,
			queryFn,
		});

		const unassignedRepository = validUserId
			? await findUnassignedRepositoryByInstallationAndGithubForUser(
					{
						installationId: normalized.installationId,
						githubRepoId: normalized.githubRepoId,
						userId: validUserId,
					},
					queryFn
			  )
			: await findUnassignedRepositoryByInstallationAndGithub({
					installationId: normalized.installationId,
					githubRepoId: normalized.githubRepoId,
					queryFn,
			  });

		if (unassignedRepository) {
			return updateRepository({
				repositoryId: unassignedRepository.id,
				projectId,
				status: requestedStatus,
				isMain,
				queryFn,
			});
		}

		// If no unassigned repository found, try to find ANY repository with this installation/github_id
		// This handles the case where a repository wasn't properly unassigned (status still "indexed")
		const anyRepository = await (queryFn || query)(
			`SELECT ${REPOSITORY_COLUMNS}
			 FROM repositories
			 WHERE installation_id = $1
			 AND github_repo_id = $2
			 LIMIT 1`,
			[normalized.installationId, normalized.githubRepoId]
		);

		if (anyRepository.rows[0]) {
			const repo = anyRepository.rows[0];

			// If the repository is already assigned to this project, just return it
			if (repo.project_id === projectId) {
				logger.info(
					{ repositoryId: repo.id, projectId },
					"[addRepositoryToProject] Repository already assigned to this project"
				);
				return repo;
			}

			// If assigned to a different project, throw an error
			if (repo.project_id) {
				throw createHttpError("Repository is already assigned to another project", 409);
			}

			// Otherwise, update the project assignment
			logger.warn(
				{ repositoryId: repo.id, currentStatus: repo.status },
				"[addRepositoryToProject] Repository found with unexpected status, updating project assignment"
			);
			return updateRepository({
				repositoryId: repo.id,
				projectId,
				status: requestedStatus,
				isMain,
				queryFn,
			});
		}
	}

	validateRepositoryIdentity(normalized);
	await ensureUserOwnsInstallation({
		installationId: normalized.installationId,
		userId: validUserId,
		queryFn,
	});
};

const getUnassignedRepositoriesByInstallation = async ({ installationId, userId }) => {
	const parsedInstallationId = parseInteger(installationId);
	if (!parsedInstallationId) {
		throw createHttpError("installation_id is required", 400);
	}

	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	await ensureUserOwnsInstallation({
		installationId: parsedInstallationId,
		userId,
	});

	return listUnassignedRepositoriesByInstallationIdForUser({
		installationId: parsedInstallationId,
		userId,
	});
};

const getAllRepositoriesByInstallation = async ({ installationId, userId }) => {
	const parsedInstallationId = parseInteger(installationId);
	if (!parsedInstallationId) {
		throw createHttpError("installation_id is required", 400);
	}

	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	await ensureUserOwnsInstallation({
		installationId: parsedInstallationId,
		userId,
	});

	return listAllRepositoriesByInstallationIdForUser({
		installationId: parsedInstallationId,
		userId,
	});
};

const getRepositoryById = async ({ repositoryId, userId }) => {
	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	const repository = await findRepositoryByIdForUser({ repositoryId, userId });
	if (!repository) {
		throw createHttpError("Repository not found", 404);
	}

	return repository;
};

const getRepositoriesByProject = async ({ projectId, userId, queryFn = undefined }) => {
	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	await ensureProjectAccessForUser({
		projectId,
		userId,
		queryFn,
	});

	return listRepositoriesByProjectId(projectId, queryFn);
};

const getRepositoryInProject = async (
	{ projectId, repositoryId, userId },
	queryFn = undefined
) => {
	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	await ensureProjectAccessForUser({
		projectId,
		userId,
		queryFn,
	});

	const repository = await findRepositoryInProject({
		projectId,
		repositoryId,
	}, queryFn);

	if (!repository) {
		throw createHttpError("Repository not found in project", 404);
	}

	return repository;
};

const removeRepositoryFromProjectById = async ({ projectId, repositoryId }, queryFn = undefined) => {
	const executeRemoval = async (fn) => {
		await deleteDocumentationConfigByRepository(repositoryId, fn);
		await deleteGeneratedDocumentsByRepository(repositoryId, fn);
		return deleteRepositoryFromProject({
			projectId,
			repositoryId,
		}, fn);
	};

	let removed;
	if (queryFn) {
		removed = await executeRemoval(queryFn);
	} else {
		removed = await withTransaction(executeRemoval);
	}

	if (!removed) {
		throw createHttpError("Repository not found in project", 404);
	}

	return true;
};

const unlinkRepositoriesFromProject = async (projectId, queryFn = undefined) => {
	const RepositoryModel = require("../models/Repository");
	return RepositoryModel.removeRepositoriesFromProject(projectId, queryFn, deleteDocumentationConfigByRepository);
};

/**
 * Delete everything in the platform DB that belongs to a GitHub installation.
 * Called when the GitHub App is uninstalled from an account.
 *
 * Execution order:
 *  1. Delete all repositories (child rows) — avoids FK constraint issues.
 *  2. Delete the github_installations row (parent).
 *
 * @param {{ installationId: string|number }} params
 * @returns {Promise<{ deletedRepositories: number, installationDeleted: boolean }>}
 */
const deleteInstallationData = async ({ installationId }) => {
	const id = String(installationId);

	logger.info({ installationId: id }, "[deleteInstallationData] Deleting all repos for installation");

	return withTransaction(async (txQueryFn) => {
		const disconnectedRepositories = await disconnectRepositoriesByInstallationId({ installationId: id }, txQueryFn);

		logger.info(
			{ installationId: id, disconnectedRepositories },
			`[deleteInstallationData] Disconnected ${disconnectedRepositories} repositor${disconnectedRepositories === 1 ? 'y' : 'ies'}`
		);

		const installationSuspended = await suspendGitHubInstallation({ installationId: id }, txQueryFn);

		if (installationSuspended) {
			logger.info({ installationId: id }, "[deleteInstallationData] Installation record suspended (soft-deleted)");
		} else {
			logger.warn({ installationId: id }, "[deleteInstallationData] Installation record not found — may have already been cleaned up");
		}

		return { disconnectedRepositories, installationSuspended };
	});
};

module.exports = {
	normalizeRepositoryInput,
	createRepository,
	syncRepositoriesForIntegration,
	addRepositoryToProject,
	getRepositoriesByProject,
	getUnassignedRepositoriesByInstallation,
	getAllRepositoriesByInstallation,
	getRepositoryById,
	getRepositoryInProject,
	removeRepositoryFromProjectById,
	deleteInstallationData,
	updateRepositoryStatus,
	unlinkRepositoriesFromProject
};
