const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");
const { hashPassword, verifyPassword } = require("../utils/encryption");
const { createUser, findUserByEmail, findUserById, findUserAuthByEmail } = require("../models/User");

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const buildTokenPayload = (user) => ({
	sub: user.id,
	email: user.email,
	displayName: user.display_name || null,
});

const issueAuthTokens = (user) => {
	const payload = buildTokenPayload(user);
	return {
		accessToken: generateAccessToken(payload),
		refreshToken: generateRefreshToken(payload),
		tokenType: "Bearer",
	};
};

const getCurrentUser = async (userId) => {
	return findUserById(userId);
};

const signupWithEmailPassword = async ({ email, password, displayName }) => {
	const normalizedEmail = email.trim().toLowerCase();
	const existingUser = await findUserByEmail(normalizedEmail);

	if (existingUser) {
		throw createHttpError("Email already registered. Use login API.", 409);
	}

	const passwordHash = await hashPassword(password);

	return createUser({
		email: normalizedEmail,
		displayName: displayName || null,
		avatarUrl: null,
		passwordHash,
	});
};

const signinWithEmailPassword = async ({ email, password }) => {
	const normalizedEmail = email.trim().toLowerCase();
	const user = await findUserAuthByEmail(normalizedEmail);

	if (!user || !user.password_hash) {
		throw createHttpError("Invalid email or password", 401);
	}

	const isPasswordValid = await verifyPassword({
		plainTextPassword: password,
		passwordHash: user.password_hash,
	});

	if (!isPasswordValid) {
		throw createHttpError("Invalid email or password", 401);
	}

	return {
		id: user.id,
		email: user.email,
		display_name: user.display_name,
		avatar_url: user.avatar_url,
		created_at: user.created_at,
		updated_at: user.updated_at,
	};
};

module.exports = {
	issueAuthTokens,
	getCurrentUser,
	signupWithEmailPassword,
	signinWithEmailPassword,
};
