const express = require("express");
const { authenticate } = require("../middleware/auth");
const { requireInternalService } = require("../middleware/internalAuth");
const validateRequest = require("../middleware/validateRequest");
const { createRateLimiter } = require("../middleware/rateLimiter");
const {
    validateAddRepositoryPayload,
    validateRepositorySyncPayload,
} = require("../utils/validators");

const {
 	createRepositoryHandler,
    syncRepositoriesHandler,
    listAvailableRepositoriesHandler,
    getRepositoryByIdHandler,
} = require("../controllers/repositoryController");

const router = express.Router();

const repositoryRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: "Too many repository requests. Please try again later.",
});

const internalSyncRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 300,
    message: "Too many internal sync requests. Please try again later.",
});

// Internal integration-service endpoint to sync repositories before project assignment.
router.post(
    "/internal/sync",
    internalSyncRateLimiter,
    requireInternalService,
    validateRequest(validateRepositorySyncPayload),
    syncRepositoriesHandler
);

// Internal-only single repository upsert endpoint (mirrors sync behavior for one repository).
router.post(
    "/",
    internalSyncRateLimiter,
    requireInternalService,
    validateRequest(validateAddRepositoryPayload),
    createRepositoryHandler
);
router.get("/available", repositoryRateLimiter, authenticate, listAvailableRepositoriesHandler);
router.get("/:repositoryId", repositoryRateLimiter, authenticate, getRepositoryByIdHandler);

module.exports = router;

