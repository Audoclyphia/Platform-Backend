const logger = require("../utils/logger");
const { withTransaction } = require("../config/database");
const {
	createProject: createProjectRecord,
	findProjectAccess,
	listProjectsForUser,
	updateProject: updateProjectRecord,
	deleteProject: deleteProjectRecord,
	findProjectById,
} = require("../models/Project");
const {
	addProjectMember,
	listProjectMembers,
	findProjectMember,
	updateProjectMemberRole,
	removeProjectMember,
} = require("../models/ProjectMember");
const { findUserByEmail } = require("../models/User");
const { findUnassignedRepositoriesByGithubRepoIdsForUser } = require("../models/Repository");
const {
	normalizeRepositoryInput,
	addRepositoryToProject,
	getRepositoriesByProject,
	getRepositoryInProject,
	removeRepositoryFromProjectById,
} = require("./repositoryService");
const { deleteGeneratedDocumentsByProject } = require("../models/GeneratedDocument");
const mqService = require("./mqService");

const OWNER_ROLE = "owner";
const MANAGER_ROLES = new Set(["owner", "admin"]);

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const normalizeProjectInput = (payload = {}) => ({
	name: payload.name,
	description: payload.description === "null" || payload.description === "" ? null : payload.description,
	isPublic: payload.isPublic ?? payload.is_public,
	publicUrlSlug: payload.publicUrlSlug === "null" || payload.publicUrlSlug === "" ? null : (payload.publicUrlSlug ?? payload.public_url_slug),
	repositoryIds: Array.isArray(payload.repositoryIds) ? payload.repositoryIds : [],
	mainRepositoryId: payload.mainRepositoryId ? Number.parseInt(payload.mainRepositoryId, 10) : undefined,
});

const ensureProjectAccess = async ({ projectId, userId }) => {
	const project = await findProjectAccess({ projectId, userId });
	if (!project) {
		throw createHttpError("Project not found", 404);
	}

	return project;
};

const ensureProjectRole = async ({ projectId, userId, allowedRoles }) => {
	const project = await ensureProjectAccess({ projectId, userId });
	if (!allowedRoles.includes(project.role)) {
		throw createHttpError("You do not have permission to perform this action", 403);
	}

	return project;
};

const dispatchProjectCreatedEvent = async ({ project, repositories }) => {
	try {
		await mqService.publishProjectCreatedEvent({
			project_id: project.id,
			owner_id: project.owner_id,
			name: project.name,
			repositories: repositories.map((repository) => ({
				repository_id: repository.id,
				installation_id: repository.installation_id,
				github_repo_id: repository.github_repo_id,
				full_name: repository.full_name,
				default_branch: repository.default_branch,
			})),
		});
	} catch (error) {
		logger.error(
			{ err: error, projectId: project.id },
			"Failed to dispatch project.created event to integration queue"
		);
	}
};

const dispatchRepositoryAddedEvent = async ({ project, repository }) => {
	try {
		await mqService.publishRepositoryAddedEvent({
			project: {
				project_id: project.id,
				owner_id: project.owner_id,
				name: project.name,
			},
			repository_id: repository.id,
			installation_id: repository.installation_id,
			github_repo_id: repository.github_repo_id,
			full_name: repository.full_name,
			default_branch: repository.default_branch,
		});
	} catch (error) {
		logger.error(
			{ err: error, projectId: project.id, repositoryId: repository.id },
			"Failed to dispatch repo.added event to integration queue"
		);
	}
};

const dispatchRepositoryRemovedEvent = async ({ project, repository }) => {
	try {
		await mqService.publishRepositoryRemovedEvent({
			project_id: project.id,
			repo_full_name: repository.full_name,
		});
	} catch (error) {
		logger.error(
			{ err: error, projectId: project.id, repositoryId: repository.id },
			"Failed to dispatch repo.removed event to indexing queue"
		);
	}
};

const dispatchProjectDeletedEvent = async ({ project }) => {
	try {
		await mqService.publishProjectDeletedEvent({
			project_id: project.id,
			delete_project: true,
		});
	} catch (error) {
		logger.error(
			{ err: error, projectId: project.id },
			"Failed to dispatch project.deleted event to indexing queue"
		);
	}
};

const createProject = async ({ userId, payload }) => {
	console.log(`payload ${payload}`)
	const normalized = normalizeProjectInput(payload);

	console.log(`normalize ${normalized.name}`)

	let validRepositories = [];
	if (normalized.repositoryIds && normalized.repositoryIds.length > 0) {
		validRepositories = await findUnassignedRepositoriesByGithubRepoIdsForUser({
			githubRepoIds: normalized.repositoryIds,
			userId,
		});

		if (validRepositories.length !== normalized.repositoryIds.length) {
			throw createHttpError("One or more repositories are invalid, already assigned, or you do not have access to them", 400);
		}
	}

	const { project, repositories } = await withTransaction(async (transactionQuery) => {
		const createdProject = await createProjectRecord({
			ownerId: userId,
			name: normalized.name.trim(),
			description: normalized.description || null,
			isPublic: normalized.isPublic ?? false,
			publicUrlSlug: normalized.publicUrlSlug || null,
			queryFn: transactionQuery,
		});

		await addProjectMember({
			projectId: createdProject.id,
			userId,
			role: OWNER_ROLE,
			queryFn: transactionQuery,
		});

		const createdRepositories = [];
		for (const repository of validRepositories) {
			const isMain = String(normalized.mainRepositoryId) === String(repository.github_repo_id);
			const repo = await addRepositoryToProject({
				projectId: createdProject.id,
				payload: { repositoryId: repository.id, isMain },
				userId,
				queryFn: transactionQuery,
			});
			createdRepositories.push(repo);
		}

		return {
			project: createdProject,
			repositories: createdRepositories,
		};
	});

	await dispatchProjectCreatedEvent({ project, repositories });

	return {
		...project,
		repositories,
	};
};

const getProjects = async (userId) => {
	return listProjectsForUser(userId);
};

const getProjectDetails = async ({ projectId, userId }) => {
	const project = await ensureProjectAccess({ projectId, userId });
	const [repositories, members] = await Promise.all([
		getRepositoriesByProject({
			projectId: project.id,
			userId,
		}),
		listProjectMembers(project.id),
	]);

	return {
		id: project.id,
		name: project.name,
		description: project.description,
		is_public: project.is_public,
		public_url_slug: project.public_url_slug,
		owner_id: project.owner_id,
		created_at: project.created_at,
		updated_at: project.updated_at,
		repositories,
		members,
	};
};

const updateProject = async ({ projectId, userId, payload }) => {
	await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: [OWNER_ROLE],
	});

	const updates = {
		name: payload.name,
		description: payload.description,
		isPublic: payload.isPublic ?? payload.is_public,
		publicUrlSlug: payload.publicUrlSlug ?? payload.public_url_slug,
	};

	const updatedProject = await updateProjectRecord({
		projectId,
		updates,
	});

	if (!updatedProject) {
		throw createHttpError("Project not found", 404);
	}

	return updatedProject;
};

const deleteProject = async ({ projectId, userId }) => {
	const project = await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: [OWNER_ROLE],
	});

	await withTransaction(async (queryFn) => {
		await deleteGeneratedDocumentsByProject(projectId, queryFn);
		await deleteProjectRecord(projectId, queryFn);
	});

	await dispatchProjectDeletedEvent({ project });
	return true;
};

const createProjectRepository = async ({ projectId, userId, payload }) => {
	const project = await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: Array.from(MANAGER_ROLES),
	});

	const repository = await addRepositoryToProject({
		projectId,
		payload,
		userId,
	});

	await dispatchRepositoryAddedEvent({ project, repository });

	return repository;
};

const deleteProjectRepository = async ({ projectId, userId, repositoryId }) => {
	const project = await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: Array.from(MANAGER_ROLES),
	});

	const repository = await getRepositoryInProject({
		projectId,
		repositoryId,
		userId,
	});

	await removeRepositoryFromProjectById({
		projectId,
		repositoryId,
	});

	await dispatchRepositoryRemovedEvent({ project, repository });

	return true;
};

const getProjectMembers = async ({ projectId, userId }) => {
	await ensureProjectAccess({ projectId, userId });
	return listProjectMembers(projectId);
};

const addMemberToProject = async ({ projectId, userId, payload }) => {
	await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: [OWNER_ROLE],
	});

	const normalizedEmail = payload.email.trim().toLowerCase();
	const role = payload.role || "member";
	const invitedUser = await findUserByEmail(normalizedEmail);

	if (!invitedUser) {
		throw createHttpError("User with provided email was not found", 404);
	}

	const member = await addProjectMember({
		projectId,
		userId: invitedUser.id,
		role,
	});

	return {
		...member,
		display_name: invitedUser.display_name,
		avatar_url: invitedUser.avatar_url,
		email: invitedUser.email,
	};
};

const changeProjectMemberRole = async ({ projectId, userId, memberUserId, role }) => {
	const project = await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: [OWNER_ROLE],
	});

	if (memberUserId === project.owner_id && role !== OWNER_ROLE) {
		throw createHttpError("Project owner role cannot be changed", 400);
	}

	const existingMember = await findProjectMember({
		projectId,
		userId: memberUserId,
	});

	if (!existingMember) {
		throw createHttpError("Project member not found", 404);
	}

	const updatedMember = await updateProjectMemberRole({
		projectId,
		userId: memberUserId,
		role,
	});

	return updatedMember;
};

const removeMemberFromProject = async ({ projectId, userId, memberUserId }) => {
	const project = await ensureProjectRole({
		projectId,
		userId,
		allowedRoles: [OWNER_ROLE],
	});

	if (memberUserId === project.owner_id) {
		throw createHttpError("Project owner cannot be removed", 400);
	}

	const removed = await removeProjectMember({
		projectId,
		userId: memberUserId,
	});

	if (!removed) {
		throw createHttpError("Project member not found", 404);
	}

	return true;
};

const getProjectRepositoryOrThrow = async ({ projectId, userId, repositoryId }) => {
	await ensureProjectAccess({ projectId, userId });
	return getRepositoryInProject({
		projectId,
		repositoryId,
		userId,
	});
};

const getProjectById = async (projectId) => {
	return findProjectById(projectId);
};

module.exports = {
	normalizeProjectInput,
	normalizeRepositoryInput,
	ensureProjectAccess,
	ensureProjectRole,
	createProject,
	getProjects,
	getProjectDetails,
	updateProject,
	deleteProject,
	createProjectRepository,
	deleteProjectRepository,
	getProjectMembers,
	addMemberToProject,
	changeProjectMemberRole,
	removeMemberFromProject,
	getProjectRepositoryOrThrow,
	getProjectById,
};
