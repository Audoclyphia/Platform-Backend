const { listGitHubInstallationsByUserId } = require("../models/GitHubInstallation");

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const isValidUUID = (id) => {
	const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
	return id && uuidRegex.test(String(id));
};

/**
 * Get all GitHub installations for the authenticated user
 * @param {Object} params - Query parameters
 * @param {string} params.userId - The authenticated user's ID
 * @param {boolean} params.includeSuspended - Whether to include suspended installations
 * @returns {Promise<Array>} List of GitHub installations
 */
const getUserGitHubInstallations = async ({ userId, includeSuspended = false }) => {
	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	const installations = await listGitHubInstallationsByUserId({
		userId,
		includeSuspended,
	});

	return installations;
};

module.exports = {
	getUserGitHubInstallations,
};
