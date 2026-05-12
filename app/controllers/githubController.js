const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const { getUserGitHubInstallations, linkUserToGitHubInstallation } = require("../service/githubService");

/**
 * GET /github/installations
 * List all GitHub installations for the authenticated user
 */
const listUserInstallationsHandler = asyncHandler(async (req, res) => {
	const includeSuspended = req.query.include_suspended === "true" || req.query.includeSuspended === "true";

	const installations = await getUserGitHubInstallations({
		userId: req.user.sub,
		includeSuspended,
	});

	return successResponse(res, { installations }, "GitHub installations fetched");
});

/**
 * POST /github/installations
 * Link a GitHub installation to the authenticated user
 */
const linkInstallationHandler = asyncHandler(async (req, res) => {
	const installationId = req.body.installationId ?? req.body.installation_id;

	const installation = await linkUserToGitHubInstallation({
		installationId,
		userId: req.user.sub,
	});

	return successResponse(res, { installation }, "GitHub installation linked");
});

module.exports = {
	listUserInstallationsHandler,
	linkInstallationHandler,
};
