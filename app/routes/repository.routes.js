const express = require("express");
const { authenticate } = require("../middleware/auth");
const { createRateLimiter } = require("../middleware/rateLimiter");
const {
    listAvailableRepositoriesHandler,
    listAllRepositoriesHandler,
    getRepositoryByIdHandler,
} = require("../controllers/repositoryController");

const router = express.Router();

const repositoryRateLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: "Too many repository requests. Please try again later.",
});

// Repository CRUD endpoints (authenticated user endpoints)
// NOTE: Internal sync is now handled via RabbitMQ (platform.sync.request queue)
// See consumers/platformSyncConsumer.js for async message handling
router.get("/available", repositoryRateLimiter, authenticate, listAvailableRepositoriesHandler);
router.get("/all", repositoryRateLimiter, authenticate, listAllRepositoriesHandler);
router.get("/:repositoryId", repositoryRateLimiter, authenticate, getRepositoryByIdHandler);

module.exports = router;

