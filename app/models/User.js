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

		// Fallback for databases where the column is named 'password' instead of 'password_hash'
		const result = await query(
			`INSERT INTO users (email, display_name, avatar_url, password)
			 VALUES ($1, $2, $3, $4)
			 RETURNING id, email, display_name, avatar_url, created_at, updated_at, password`,
			[email, displayName || null, avatarUrl || null, passwordHash || null]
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

		// Fallback for databases where the column is named 'password' instead of 'password_hash'
		const result = await query(
			`SELECT id, email, display_name, avatar_url, password, created_at, updated_at
			 FROM users
			 WHERE email = $1`,
			[email]
		);

		if (!result.rows[0]) {
			return null;
		}

		return {
			...result.rows[0],
			password_hash: result.rows[0].password,
		};
	}
};

const updateUserProfile = async (id, { displayName, avatarUrl }) => {
	const updates = [];
	const values = [];
	let paramIndex = 1;

	if (displayName !== undefined) {
		updates.push(`display_name = $${paramIndex}`);
		values.push(displayName);
		paramIndex += 1;
	}

	if (avatarUrl !== undefined) {
		updates.push(`avatar_url = $${paramIndex}`);
		values.push(avatarUrl);
		paramIndex += 1;
	}

	if (updates.length === 0) {
		return findUserById(id);
	}

	values.push(id);

	const result = await query(
		`UPDATE users
		 SET ${updates.join(", ")}, updated_at = NOW()
		 WHERE id = $${paramIndex}
		 RETURNING id, email, display_name, avatar_url, created_at, updated_at`,
		values
	);

	return result.rows[0] || null;
};

module.exports = {
	createUser,
	findUserById,
	findUserByEmail,
	findUserAuthByEmail,
	updateUserProfile,
};
