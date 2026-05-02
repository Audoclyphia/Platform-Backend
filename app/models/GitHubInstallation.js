const { query } = require("../config/database");

const findGitHubInstallationById = async ({ installationId }, queryFn = query) => {
	const result = await queryFn(
		`SELECT id, user_id, installation_id, account_login, account_type, suspended_at
		 FROM github_installations
		 WHERE installation_id = $1`,
		[installationId]
	);

	return result.rows[0] || null;
};

const findGitHubInstallationByIdForUser = async ({ installationId, userId }, queryFn = query) => {
	const result = await queryFn(
		`SELECT id, user_id, installation_id, account_login, account_type, suspended_at
		 FROM github_installations
		 WHERE installation_id = $1
			AND user_id = $2`,
		[installationId, userId]
	);

	return result.rows[0] || null;
};

const createGitHubInstallationPlaceholder = async (
	{ installationId, accountLogin, accountType = "User" },
	queryFn = query
) => {
	const safeLogin = String(accountLogin || `installation-${installationId}`).slice(0, 255);
	const safeType = String(accountType || "User").slice(0, 255);

	const result = await queryFn(
		`INSERT INTO github_installations (installation_id, account_login, account_type)
		 VALUES ($1, $2, $3)
		 ON CONFLICT (installation_id)
		 DO UPDATE SET updated_at = NOW()
		 RETURNING id, user_id, installation_id, account_login, account_type, suspended_at`,
		[installationId, safeLogin, safeType]
	);

	return result.rows[0] || null;
};

module.exports = {
	findGitHubInstallationById,
	findGitHubInstallationByIdForUser,
	createGitHubInstallationPlaceholder,
};
