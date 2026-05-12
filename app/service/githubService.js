const {
	listGitHubInstallationsByUserId,
	findGitHubInstallationById,
	createGitHubInstallationPlaceholder,
	linkGitHubInstallationToUser,
} = require("../models/GitHubInstallation");

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const isValidUUID = (id) => {
	const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
	return id && uuidRegex.test(String(id));
};

const parseInteger = (value) => {
	const parsed = Number.parseInt(value, 10);
	return Number.isInteger(parsed) ? parsed : null;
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

/**
 * Link an installation to the authenticated user
 * @param {Object} params - Input parameters
 * @param {string|number} params.installationId - The GitHub installation ID
 * @param {string} params.userId - The authenticated user's ID
 * @returns {Promise<Object>} Updated installation record
 */
const linkUserToGitHubInstallation = async ({ installationId, userId }) => {
	if (!isValidUUID(userId)) {
		throw createHttpError("Authenticated user is required", 401);
	}

	const parsedInstallationId = parseInteger(installationId);
	if (!parsedInstallationId) {
		throw createHttpError("installation_id is required and must be an integer", 400);
	}

	let installation = await findGitHubInstallationById({ installationId: parsedInstallationId });

	if (!installation) {
		installation = await createGitHubInstallationPlaceholder({
			installationId: parsedInstallationId,
			accountLogin: `installation-${parsedInstallationId}`,
			accountType: "User",
		});
	}

	if (installation?.userId && installation.userId !== userId) {
		throw createHttpError("Installation is already linked to another user", 409);
	}

	if (installation?.userId === userId) {
		return installation;
	}

	return linkGitHubInstallationToUser({
		installationId: parsedInstallationId,
		userId,
	});
};

module.exports = {
	getUserGitHubInstallations,
	linkUserToGitHubInstallation,
};
