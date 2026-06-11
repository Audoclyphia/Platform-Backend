const {
	generateAccessToken,
	generateRefreshToken,
	verifyRefreshToken,
} = require("../utils/jwt");
const { hashPassword, verifyPassword } = require("../utils/encryption");
const {
	findRefreshToken,
	revokeRefreshToken,
	saveRefreshToken,
	deleteExpiredRefreshTokens,
} = require("../models/RefreshToken");
const {
	createUser,
	findUserByEmail,
	findUserById,
	findUserAuthByEmail,
	updateUserProfile,
} = require("../models/User");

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

const issueAuthTokens = async (user) => {
	const payload = buildTokenPayload(user);
	const tokens = {
		accessToken: generateAccessToken(payload),
		refreshToken: generateRefreshToken(payload),
		tokenType: "Bearer",
	};

	const refreshPayload = verifyRefreshToken(tokens.refreshToken);
	if (!refreshPayload || !refreshPayload.exp) {
		throw createHttpError("Generated refresh token is invalid", 500);
	};

	await saveRefreshToken({
		userId: user.id,
		refreshToken: tokens.refreshToken,
		expiresAt: new Date(refreshPayload.exp * 1000),
	});

	return tokens;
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

	// Generate display name from email if not provided
	const generatedDisplayName = displayName || (() => {
		const emailLocalPart = normalizedEmail.split('@')[0];
		// Capitalize first letter and replace dots/underscores with spaces
		return emailLocalPart
			.charAt(0).toUpperCase() + emailLocalPart.slice(1)
			.replace(/[._]/g, ' ');
	})();

	return createUser({
		email: normalizedEmail,
		displayName: generatedDisplayName,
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

const refreshAuthTokens = async ({ refreshToken }) => {
	await deleteExpiredRefreshTokens();

	let payload;

	try {
		payload = verifyRefreshToken(refreshToken);
	} catch (error) {
		throw createHttpError("Invalid or expired refresh token", 401);
	}

	if (!payload || !payload.sub) {
		throw createHttpError("Invalid refresh token payload", 401);
	}

	const storedToken = await findRefreshToken({ refreshToken });
	if (!storedToken || storedToken.user_id !== payload.sub) {
		throw createHttpError("Refresh token is not active", 401);
	}

	if (storedToken.revoked_at) {
		throw createHttpError("Refresh token has been revoked", 401);
	}

	if (new Date(storedToken.expires_at).getTime() <= Date.now()) {
		throw createHttpError("Refresh token has expired", 401);
	}

	const user = await findUserById(payload.sub);
	if (!user) {
		throw createHttpError("User not found for refresh token", 404);
	}

	const rotatedTokens = await issueAuthTokens(user);
	await revokeRefreshToken({
		refreshToken,
		replacedByRefreshToken: rotatedTokens.refreshToken,
	});

	return rotatedTokens;
};

const logoutWithRefreshToken = async ({ refreshToken }) => {
	await deleteExpiredRefreshTokens();

	try {
		verifyRefreshToken(refreshToken);
	} catch (error) {
		throw createHttpError("Invalid or expired refresh token", 401);
	}

	const storedToken = await findRefreshToken({ refreshToken });
	if (!storedToken || storedToken.revoked_at) {
		throw createHttpError("Refresh token is not active", 401);
	}

	await revokeRefreshToken({ refreshToken });

	return true;
};

const updateCurrentUserProfile = async (userId, { displayName, avatarUrl }) => {
	const updatedUser = await updateUserProfile(userId, {
		displayName,
		avatarUrl,
	});

	if (!updatedUser) {
		throw createHttpError("Authenticated user not found", 404);
	}

	return updatedUser;
};

module.exports = {
	issueAuthTokens,
	getCurrentUser,
	signupWithEmailPassword,
	signinWithEmailPassword,
	refreshAuthTokens,
	logoutWithRefreshToken,
	updateCurrentUserProfile,
};
