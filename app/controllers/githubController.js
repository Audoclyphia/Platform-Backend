const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const { getUserGitHubInstallations } = require("../service/githubService");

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

module.exports = {
	listUserInstallationsHandler,
};
