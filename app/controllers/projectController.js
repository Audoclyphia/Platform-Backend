const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const {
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
} = require("../service/projectService");

const createProjectHandler = asyncHandler(async (req, res) => {
	const project = await createProject({
		userId: req.user.sub,
		payload: req.body,
	});

	return successResponse(res, project, "Project created", 201);
});

const listProjectsHandler = asyncHandler(async (req, res) => {
	const projects = await getProjects(req.user.sub);

	return successResponse(res, projects, "Projects fetched");
});

const getProjectHandler = asyncHandler(async (req, res) => {
	const project = await getProjectDetails({
		projectId: req.params.projectId,
		userId: req.user.sub,
	});

	return successResponse(res, project, "Project fetched");
});

const updateProjectHandler = asyncHandler(async (req, res) => {
	const project = await updateProject({
		projectId: req.params.projectId,
		userId: req.user.sub,
		payload: req.body,
	});

	return successResponse(res, project, "Project updated");
});

const deleteProjectHandler = asyncHandler(async (req, res) => {
	await deleteProject({
		projectId: req.params.projectId,
		userId: req.user.sub,
	});

	return res.status(204).send();
});

const addProjectRepositoryHandler = asyncHandler(async (req, res) => {
	const repository = await createProjectRepository({
		projectId: req.params.projectId,
		userId: req.user.sub,
		payload: req.body,
	});

	return successResponse(res, repository, "Repository added to project", 201);
});

const removeProjectRepositoryHandler = asyncHandler(async (req, res) => {
	await deleteProjectRepository({
		projectId: req.params.projectId,
		userId: req.user.sub,
		repositoryId: req.params.repoId,
	});

	return res.status(204).send();
});

const listProjectMembersHandler = asyncHandler(async (req, res) => {
	const members = await getProjectMembers({
		projectId: req.params.projectId,
		userId: req.user.sub,
	});

	return successResponse(res, members, "Project members fetched");
});

const addProjectMemberHandler = asyncHandler(async (req, res) => {
	const member = await addMemberToProject({
		projectId: req.params.projectId,
		userId: req.user.sub,
		payload: req.body,
	});

	return successResponse(res, member, "Project member added", 201);
});

const updateProjectMemberRoleHandler = asyncHandler(async (req, res) => {
	const member = await changeProjectMemberRole({
		projectId: req.params.projectId,
		userId: req.user.sub,
		memberUserId: req.params.userId,
		role: req.body.role,
	});

	return successResponse(res, member, "Project member role updated");
});

const removeProjectMemberHandler = asyncHandler(async (req, res) => {
	await removeMemberFromProject({
		projectId: req.params.projectId,
		userId: req.user.sub,
		memberUserId: req.params.userId,
	});

	return res.status(204).send();
});

module.exports = {
	createProjectHandler,
	listProjectsHandler,
	getProjectHandler,
	updateProjectHandler,
	deleteProjectHandler,
	addProjectRepositoryHandler,
	removeProjectRepositoryHandler,
	listProjectMembersHandler,
	addProjectMemberHandler,
	updateProjectMemberRoleHandler,
	removeProjectMemberHandler,
};
