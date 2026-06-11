const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const {
    createRepository,
    syncRepositoriesForIntegration,
    addRepositoryToProject,
	getRepositoriesByProject,
    getUnassignedRepositoriesByInstallation,
    getAllRepositoriesByInstallation,
    getRepositoryById,
	getRepositoryInProject,
    removeRepositoryFromProjectById,
} = require("../service/repositoryService");

const getRepositoryParam = (req) => req.params.repoId || req.params.repositoryId;

const createRepositoryHandler = asyncHandler(async (req, res) => {
    const repository = await createRepository({ payload: req.body });
    return successResponse(res, repository, "Repository created", 201);
});

const syncRepositoriesHandler = asyncHandler(async (req, res) => {
    let userId = req.body.userId ?? req.body.user_id ?? req.user?.sub;
    
    // If the userId is provided but it's not a valid UUID (e.g. it's a GitHub integer ID), set it to null
    const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    if (userId && !uuidRegex.test(String(userId))) {
        userId = null;
    }

    const repositories = await syncRepositoriesForIntegration({
        installationId: req.body.installationId ?? req.body.installation_id,
        repositories: req.body.repositories,
        userId,
    });

    return successResponse(res, repositories, "Repositories synced", 201);
});

const addRepositoryHandler = asyncHandler(async (req, res) => {
	const repository = await addRepositoryToProject({
		projectId: req.params.projectId,
		payload: req.body,
        userId: req.user?.sub,
	});

    return successResponse(res, repository, "Repository added to project", 201);
});

const listRepositoriesHandler = asyncHandler(async (req, res) => {
    const repositories = await getRepositoriesByProject({
        projectId: req.params.projectId,
        userId: req.user.sub,
    });
    return successResponse(res, repositories, "Project repositories fetched");
});

const listAvailableRepositoriesHandler = asyncHandler(async (req, res) => {
    const installationId = Number.parseInt(
        req.query.installationId ?? req.query.installation_id,
        10
    );
    
    if (Number.isNaN(installationId)) {
        return successResponse(res, [], "No installation ID provided");
    }

    const repositories = await getUnassignedRepositoriesByInstallation({
        installationId,
        userId: req.user.sub,
    });

    return successResponse(res, repositories, "Available repositories fetched");
});

const listAllRepositoriesHandler = asyncHandler(async (req, res) => {
    const installationId = Number.parseInt(
        req.query.installationId ?? req.query.installation_id,
        10
    );
    
    if (Number.isNaN(installationId)) {
        return successResponse(res, [], "No installation ID provided");
    }

    const repositories = await getAllRepositoriesByInstallation({
        installationId,
        userId: req.user.sub,
    });

    return successResponse(res, repositories, "All repositories fetched");
});

const getRepositoryByIdHandler = asyncHandler(async (req, res) => {
    const repository = await getRepositoryById({
        repositoryId: getRepositoryParam(req),
        userId: req.user.sub,
    });

    return successResponse(res, repository, "Repository fetched");
});

const getRepositoryHandler = asyncHandler(async (req, res) => {
    const repository = await getRepositoryInProject({
        projectId: req.params.projectId,
        repositoryId: getRepositoryParam(req),
        userId: req.user.sub,
    });

    return successResponse(res, repository, "Repository fetched");
});

const removeRepositoryHandler = asyncHandler(async (req, res) => {
    await removeRepositoryFromProjectById({
        projectId: req.params.projectId,
        repositoryId: getRepositoryParam(req),
    });
    return res.status(204).send();
});

module.exports = {
    createRepositoryHandler,
    syncRepositoriesHandler,
    addRepositoryHandler,
    listRepositoriesHandler,
    listAvailableRepositoriesHandler,
    listAllRepositoriesHandler,
    getRepositoryByIdHandler,
    getRepositoryHandler,
    removeRepositoryHandler,
};