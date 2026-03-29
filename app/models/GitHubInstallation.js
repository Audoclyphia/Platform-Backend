const { query } = require("../config/database");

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

module.exports = {
	findGitHubInstallationByIdForUser,
};
