const express = require("express");
const { authenticate } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { createRateLimiter } = require("../middleware/rateLimiter");
const {
	validateCreateProjectPayload,
	validateUpdateProjectPayload,
	validateAddRepositoryPayload,
	validateProjectMemberPayload,
	validateProjectMemberRolePayload,
	validateDocumentationConfigPayload,
} = require("../utils/validators");
const {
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
} = require("../controllers/projectController");
const {
	listRepositoriesHandler,
	getRepositoryHandler,
} = require("../controllers/repositoryController");
const {
	getRepositoryConfigHandler,
	replaceRepositoryConfigHandler,
	listGeneratedDocumentsHandler,
	getGeneratedDocumentHandler,
} = require("../controllers/documentationController");

const router = express.Router();
const projectRateLimiter = createRateLimiter({
	windowMs: 15 * 60 * 1000,
	max: 180,
	message: "Too many project requests. Please try again later.",
});

router.post(
	"/",
	projectRateLimiter,
	authenticate,
	validateRequest(validateCreateProjectPayload),
	createProjectHandler
);
router.get("/", projectRateLimiter, authenticate, listProjectsHandler);
router.get("/:projectId", projectRateLimiter, authenticate, getProjectHandler);
router.patch(
	"/:projectId",
	projectRateLimiter,
	authenticate,
	validateRequest(validateUpdateProjectPayload),
	updateProjectHandler
);
router.delete("/:projectId", projectRateLimiter, authenticate, deleteProjectHandler);

router.post(
	"/:projectId/repos",
	projectRateLimiter,
	authenticate,
	validateRequest(validateAddRepositoryPayload),
	addProjectRepositoryHandler
);
router.get("/:projectId/repos", projectRateLimiter, authenticate, listRepositoriesHandler);
router.get("/:projectId/repos/:repoId", projectRateLimiter, authenticate, getRepositoryHandler);
router.delete(
	"/:projectId/repos/:repoId",
	projectRateLimiter,
	authenticate,
	removeProjectRepositoryHandler
);

router.get("/:projectId/members", projectRateLimiter, authenticate, listProjectMembersHandler);
router.post(
	"/:projectId/members",
	projectRateLimiter,
	authenticate,
	validateRequest(validateProjectMemberPayload),
	addProjectMemberHandler
);
router.patch(
	"/:projectId/members/:userId",
	projectRateLimiter,
	authenticate,
	validateRequest(validateProjectMemberRolePayload),
	updateProjectMemberRoleHandler
);
router.delete(
	"/:projectId/members/:userId",
	projectRateLimiter,
	authenticate,
	removeProjectMemberHandler
);

router.get(
	"/:projectId/repos/:repoId/config",
	projectRateLimiter,
	authenticate,
	getRepositoryConfigHandler
);
router.put(
	"/:projectId/repos/:repoId/config",
	projectRateLimiter,
	authenticate,
	validateRequest(validateDocumentationConfigPayload),
	replaceRepositoryConfigHandler
);

router.get(
	"/:projectId/repos/:repoId/documents",
	projectRateLimiter,
	authenticate,
	listGeneratedDocumentsHandler
);
router.get(
	"/:projectId/repos/:repoId/documents/:documentId",
	projectRateLimiter,
	authenticate,
	getGeneratedDocumentHandler
);

module.exports = router;
