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
		`SELECT id, user_id, installation_id, account_login, account_type, suspended_at, created_at, updated_at
		 FROM github_installations
		 WHERE installation_id = $1
			AND user_id = $2`,
		[installationId, userId]
	);

	return result.rows[0] || null;
};

const listGitHubInstallationsByUserId = async ({ userId, includeSuspended = false }, queryFn = query) => {
	const suspendedFilter = includeSuspended ? "" : "AND suspended_at IS NULL";
	
	const result = await queryFn(
		`SELECT id, user_id, installation_id, account_login, account_type, suspended_at, created_at, updated_at
		 FROM github_installations
		 WHERE user_id = $1
			${suspendedFilter}
		 ORDER BY created_at DESC`,
		[userId]
	);

	return result.rows;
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
}

const upsertGitHubInstallation = async (
	{ installationId, userId = null, accountLogin = null, accountType = "User", suspendedAt = null },
	queryFn = query
) => {
	const result = await queryFn(
		`INSERT INTO github_installations (installation_id, user_id, account_login, account_type, suspended_at)
		 VALUES ($1, $2, $3, $4, $5)
		 ON CONFLICT (installation_id) 
		 DO UPDATE SET 
		 	user_id = COALESCE(EXCLUDED.user_id, github_installations.user_id),
			account_login = EXCLUDED.account_login,
			account_type = EXCLUDED.account_type,
			suspended_at = EXCLUDED.suspended_at,
			updated_at = NOW()
		 RETURNING id, user_id, installation_id, account_login, account_type, suspended_at, created_at, updated_at`,
		[installationId, userId, accountLogin, accountType, suspendedAt]
	);

	return result.rows[0];
};

module.exports = {
	findGitHubInstallationById,
	findGitHubInstallationByIdForUser,
	listGitHubInstallationsByUserId,
	createGitHubInstallationPlaceholder,
	upsertGitHubInstallation,
};
