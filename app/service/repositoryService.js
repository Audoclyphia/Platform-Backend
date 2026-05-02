const {
	createRepository: createRepositoryRecord,
	updateRepository,
	listRepositoriesByProjectId,
	findRepositoryById,
	findRepositoryByIdForUser,
	findUnassignedRepositoryByInstallationAndGithub,
	findUnassignedRepositoryByInstallationAndGithubForUser,
	listUnassignedRepositoriesByInstallationIdForUser,
	findRepositoryInProject,
	deleteRepositoryFromProject,
} = require("../models/Repository");
const { findProjectAccess } = require("../models/Project");
const {
	findGitHubInstallationById,
	findGitHubInstallationByIdForUser,
	createGitHubInstallationPlaceholder,
} = require("../models/GitHubInstallation");

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const parseInteger = (value) => {
	const parsed = Number.parseInt(value, 10);
	return Number.isInteger(parsed) ? parsed : null;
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
	if (!userId) {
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
	if (!userId) {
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

const createOrUpdateUnassignedRepository = async ({ payload, queryFn = undefined }) => {
	const normalized = normalizeRepositoryInput(payload);
	validateRepositoryIdentity(normalized);

	const existing = await findUnassignedRepositoryByInstallationAndGithub({
		installationId: normalized.installationId,
		githubRepoId: normalized.githubRepoId,
		queryFn,
	});

	if (existing) {
		return updateRepository({
			repositoryId: existing.id,
			fullName: normalized.fullName,
			defaultBranch: normalized.defaultBranch,
			isPrivate: normalized.isPrivate,
			status: payload.status || existing.status || "pending",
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
		status: payload.status || "pending",
		queryFn,
	});
};

const createRepository = async ({ payload, queryFn }) => {
	return createOrUpdateUnassignedRepository({ payload, queryFn });
};

const syncRepositoriesForIntegration = async ({ installationId, repositories, queryFn = undefined }) => {
	if (!Array.isArray(repositories) || repositories.length === 0) {
		throw createHttpError("repositories must be a non-empty array", 400);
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
		queryFn,
	});

	const results = [];
	for (const repositoryPayload of normalizedRepositories) {
		const repository = await createOrUpdateUnassignedRepository({
			payload: repositoryPayload,
			queryFn,
		});
		results.push(repository);
	}

	return results;
};

const addRepositoryToProject = async ({ projectId, payload, userId, queryFn = undefined }) => {
	const normalized = normalizeRepositoryInput(payload);
	const requestedStatus = payload.status || "pending";

	if (normalized.repositoryId) {
		const existingRepository = userId
			? await findRepositoryByIdForUser(
					{ repositoryId: normalized.repositoryId, userId },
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
			fullName: normalized.fullName ?? existingRepository.full_name,
			defaultBranch: normalized.defaultBranch ?? existingRepository.default_branch,
			isPrivate:
				normalized.isPrivate !== undefined
					? normalized.isPrivate
					: existingRepository.is_private,
			status: requestedStatus,
			queryFn,
		});
	}

	if (normalized.installationId && normalized.githubRepoId) {
		await ensureUserOwnsInstallation({
			installationId: normalized.installationId,
			userId,
			queryFn,
		});

		const unassignedRepository = userId
			? await findUnassignedRepositoryByInstallationAndGithubForUser(
					{
						installationId: normalized.installationId,
						githubRepoId: normalized.githubRepoId,
						userId,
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
				fullName: normalized.fullName ?? unassignedRepository.full_name,
				defaultBranch: normalized.defaultBranch ?? unassignedRepository.default_branch,
				isPrivate:
					normalized.isPrivate !== undefined
						? normalized.isPrivate
						: unassignedRepository.is_private,
				status: requestedStatus,
				queryFn,
			});
		}
	}

	validateRepositoryIdentity(normalized);
	await ensureUserOwnsInstallation({
		installationId: normalized.installationId,
		userId,
		queryFn,
	});

	return createRepositoryRecord({
		projectId,
		installationId: normalized.installationId,
		githubRepoId: normalized.githubRepoId,
		fullName: normalized.fullName,
		defaultBranch: normalized.defaultBranch,
		isPrivate: normalized.isPrivate,
		status: requestedStatus,
		queryFn,
	});
};

const getUnassignedRepositoriesByInstallation = async ({ installationId, userId }) => {
	const parsedInstallationId = parseInteger(installationId);
	if (!parsedInstallationId) {
		throw createHttpError("installation_id is required", 400);
	}

	if (!userId) {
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

const getRepositoryById = async ({ repositoryId, userId }) => {
	if (!userId) {
		throw createHttpError("Authenticated user is required", 401);
	}

	const repository = await findRepositoryByIdForUser({ repositoryId, userId });
	if (!repository) {
		throw createHttpError("Repository not found", 404);
	}

	return repository;
};

const getRepositoriesByProject = async ({ projectId, userId, queryFn = undefined }) => {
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
	const removed = await deleteRepositoryFromProject({
		projectId,
		repositoryId,
	}, queryFn);

	if (!removed) {
		throw createHttpError("Repository not found in project", 404);
	}

	return true;
};

module.exports = {
	normalizeRepositoryInput,
	createRepository,
	syncRepositoriesForIntegration,
	addRepositoryToProject,
	getRepositoriesByProject,
	getUnassignedRepositoriesByInstallation,
	getRepositoryById,
	getRepositoryInProject,
	removeRepositoryFromProjectById,
};
