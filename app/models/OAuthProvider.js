const { query } = require("../config/database");

const createOAuthProvider = async ({
	userId,
	provider,
	providerUserId,
	accessToken,
	refreshToken,
	tokenExpiresAt,
	scopes,
}) => {
	const result = await query(
		`INSERT INTO oauth_providers (
			user_id,
			provider,
			provider_user_id,
			access_token,
			refresh_token,
			token_expires_at,
			scopes
		) VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING id, user_id, provider, provider_user_id, created_at, updated_at`,
		[
			userId,
			provider,
			providerUserId,
			accessToken || null,
			refreshToken || null,
			tokenExpiresAt || null,
			scopes || null,
		]
	);
	return result.rows[0];
};

const findOAuthProvider = async ({ provider, providerUserId }) => {
	const result = await query(
		`SELECT id, user_id, provider, provider_user_id, access_token, refresh_token, token_expires_at, scopes
		 FROM oauth_providers
		 WHERE provider = $1 AND provider_user_id = $2`,
		[provider, providerUserId]
	);
	return result.rows[0] || null;
};

const updateOAuthProviderToken = async ({
	id,
	accessToken,
	refreshToken,
	tokenExpiresAt,
	scopes,
}) => {
	const result = await query(
		`UPDATE oauth_providers
		 SET access_token = $1,
				 refresh_token = $2,
				 token_expires_at = $3,
				 scopes = $4,
				 updated_at = NOW()
		 WHERE id = $5
		 RETURNING id, user_id, provider, provider_user_id, updated_at`,
		[accessToken || null, refreshToken || null, tokenExpiresAt || null, scopes || null, id]
	);
	return result.rows[0] || null;
};

module.exports = {
	createOAuthProvider,
	findOAuthProvider,
	updateOAuthProviderToken,
};
