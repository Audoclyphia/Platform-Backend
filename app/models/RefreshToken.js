const crypto = require("crypto");
const { query } = require("../config/database");
const logger = require("../utils/logger");

const hashToken = (token) =>
	crypto.createHash("sha256").update(String(token), "utf8").digest("hex");

let refreshTokenTableReady = false;
let useInMemoryFallback = false;
const inMemoryTokenStore = new Map();

const buildMemoryRecord = ({ tokenHash, userId, expiresAt, existing }) => ({
	token_hash: tokenHash,
	user_id: userId,
	expires_at: expiresAt,
	revoked_at: existing?.revoked_at || null,
	replaced_by_hash: existing?.replaced_by_hash || null,
	created_at: existing?.created_at || new Date(),
});

const ensureRefreshTokenTable = async (queryFn = query) => {
	if (useInMemoryFallback) {
		return;
	}

	if (refreshTokenTableReady && queryFn === query) {
		return;
	}

	try {
		await queryFn(
			`CREATE TABLE IF NOT EXISTS refresh_tokens (
				token_hash VARCHAR(64) PRIMARY KEY,
				user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
				expires_at TIMESTAMPTZ NOT NULL,
				created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
				revoked_at TIMESTAMPTZ,
				replaced_by_hash VARCHAR(64)
			)`,
			[]
		);

		await queryFn(
			`CREATE INDEX IF NOT EXISTS refresh_tokens_user_idx
			 ON refresh_tokens(user_id)`,
			[]
		);

		await queryFn(
			`CREATE INDEX IF NOT EXISTS refresh_tokens_expires_idx
			 ON refresh_tokens(expires_at)`,
			[]
		);
	} catch (error) {
		useInMemoryFallback = true;
		logger.warn(
			{ err: error },
			"Falling back to in-memory refresh-token store because DB table bootstrap failed"
		);
		return;
	}

	if (queryFn === query) {
		refreshTokenTableReady = true;
	}
};

const saveRefreshToken = async ({ userId, refreshToken, expiresAt, queryFn = query }) => {
	await ensureRefreshTokenTable(queryFn);
	const tokenHash = hashToken(refreshToken);

	if (useInMemoryFallback) {
		const existing = inMemoryTokenStore.get(tokenHash);
		const record = buildMemoryRecord({
			tokenHash,
			userId,
			expiresAt,
			existing,
		});
		record.revoked_at = null;
		record.replaced_by_hash = null;
		inMemoryTokenStore.set(tokenHash, record);
		return record;
	}

	const result = await queryFn(
		`INSERT INTO refresh_tokens (token_hash, user_id, expires_at)
		 VALUES ($1, $2, $3)
		 ON CONFLICT (token_hash)
		 DO UPDATE SET
			user_id = EXCLUDED.user_id,
			expires_at = EXCLUDED.expires_at,
			revoked_at = NULL,
			replaced_by_hash = NULL
		 RETURNING token_hash, user_id, expires_at, revoked_at, replaced_by_hash, created_at`,
		[tokenHash, userId, expiresAt]
	);

	return result.rows[0] || null;
};

const findRefreshToken = async ({ refreshToken, queryFn = query }) => {
	await ensureRefreshTokenTable(queryFn);
	const tokenHash = hashToken(refreshToken);

	if (useInMemoryFallback) {
		return inMemoryTokenStore.get(tokenHash) || null;
	}

	const result = await queryFn(
		`SELECT token_hash, user_id, expires_at, revoked_at, replaced_by_hash, created_at
		 FROM refresh_tokens
		 WHERE token_hash = $1`,
		[tokenHash]
	);

	return result.rows[0] || null;
};

const revokeRefreshToken = async ({ refreshToken, replacedByRefreshToken, queryFn = query }) => {
	await ensureRefreshTokenTable(queryFn);
	const tokenHash = hashToken(refreshToken);
	const replacedByHash = replacedByRefreshToken ? hashToken(replacedByRefreshToken) : null;

	if (useInMemoryFallback) {
		const existing = inMemoryTokenStore.get(tokenHash);
		if (!existing) {
			return null;
		}

		existing.revoked_at = existing.revoked_at || new Date();
		existing.replaced_by_hash = replacedByHash || existing.replaced_by_hash;
		inMemoryTokenStore.set(tokenHash, existing);
		return existing;
	}

	const result = await queryFn(
		`UPDATE refresh_tokens
		 SET revoked_at = COALESCE(revoked_at, NOW()),
			 replaced_by_hash = COALESCE($2, replaced_by_hash)
		 WHERE token_hash = $1
		 RETURNING token_hash, user_id, expires_at, revoked_at, replaced_by_hash, created_at`,
		[tokenHash, replacedByHash]
	);

	return result.rows[0] || null;
};

const deleteExpiredRefreshTokens = async ({ queryFn = query } = {}) => {
	await ensureRefreshTokenTable(queryFn);

	if (useInMemoryFallback) {
		const now = Date.now();
		for (const [tokenHash, record] of inMemoryTokenStore.entries()) {
			if (new Date(record.expires_at).getTime() < now) {
				inMemoryTokenStore.delete(tokenHash);
			}
		}
		return;
	}

	await queryFn(
		`DELETE FROM refresh_tokens
		 WHERE expires_at < NOW()`,
		[]
	);
};

module.exports = {
	ensureRefreshTokenTable,
	hashToken,
	saveRefreshToken,
	findRefreshToken,
	revokeRefreshToken,
	deleteExpiredRefreshTokens,
};
