const express = require("express");
const { authenticate } = require("../middleware/auth");
const { createRateLimiter } = require("../middleware/rateLimiter");
const { listUserInstallationsHandler, linkInstallationHandler } = require("../controllers/githubController");

const router = express.Router();

const githubRateLimiter = createRateLimiter({
	windowMs: 15 * 60 * 1000, // 15 minutes
	max: 100,
	message: "Too many GitHub requests. Please try again later.",
});

/**
 * GET /github/installations
 * List all GitHub App installations for the authenticated user
 * Query params:
 *   - include_suspended (boolean): Include suspended installations (default: false)
 */
router.get("/installations", githubRateLimiter, authenticate, listUserInstallationsHandler);

/**
 * POST /github/installations
 * Link a GitHub installation to the authenticated user
 * Body:
 *   - installationId (number|string)
 */
router.post("/installations", githubRateLimiter, authenticate, linkInstallationHandler);

module.exports = router;
