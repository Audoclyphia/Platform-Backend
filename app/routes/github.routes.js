const express = require("express");
const { authenticate } = require("../middleware/auth");
const { createRateLimiter } = require("../middleware/rateLimiter");
const { listUserInstallationsHandler } = require("../controllers/githubController");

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

module.exports = router;
