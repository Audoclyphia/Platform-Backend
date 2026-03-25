const { query } = require("../config/database");

const createUser = async ({ email, displayName, avatarUrl, passwordHash }) => {
	try {
		const result = await query(
			`INSERT INTO users (email, display_name, avatar_url, password_hash)
			 VALUES ($1, $2, $3, $4)
			 RETURNING id, email, display_name, avatar_url, created_at, updated_at`,
			[email, displayName || null, avatarUrl || null, passwordHash || null]
		);
		return result.rows[0];
	} catch (error) {
		if (error.code !== "42703") {
			throw error;
		}

		const result = await query(
			`INSERT INTO users (email, display_name, avatar_url)
			 VALUES ($1, $2, $3)
			 RETURNING id, email, display_name, avatar_url, created_at, updated_at`,
			[email, displayName || null, avatarUrl || null]
		);
		return result.rows[0];
	}
};

const findUserById = async (id) => {
	const result = await query(
		`SELECT id, email, display_name, avatar_url, created_at, updated_at
		 FROM users
		 WHERE id = $1`,
		[id]
	);
	return result.rows[0] || null;
};

const findUserByEmail = async (email) => {
	const result = await query(
		`SELECT id, email, display_name, avatar_url, created_at, updated_at
		 FROM users
		 WHERE email = $1`,
		[email]
	);
	return result.rows[0] || null;
};

const findUserAuthByEmail = async (email) => {
	try {
		const result = await query(
			`SELECT id, email, display_name, avatar_url, password_hash, created_at, updated_at
			 FROM users
			 WHERE email = $1`,
			[email]
		);
		return result.rows[0] || null;
	} catch (error) {
		if (error.code !== "42703") {
			throw error;
		}

		const result = await query(
			`SELECT id, email, display_name, avatar_url, created_at, updated_at
			 FROM users
			 WHERE email = $1`,
			[email]
		);

		if (!result.rows[0]) {
			return null;
		}

		return {
			...result.rows[0],
			password_hash: null,
		};
	}
};

module.exports = {
	createUser,
	findUserById,
	findUserByEmail,
	findUserAuthByEmail,
};
