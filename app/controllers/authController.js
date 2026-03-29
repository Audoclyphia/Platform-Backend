const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const {
	getCurrentUser,
	issueAuthTokens,
	logoutWithRefreshToken,
	refreshAuthTokens,
	signupWithEmailPassword,
	signinWithEmailPassword,
	updateCurrentUserProfile,
} = require("../service/authService");

const signup = asyncHandler(async (req, res) => {
	const user = await signupWithEmailPassword(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"Signup successful",
		201
	);
});

const signin = asyncHandler(async (req, res) => {
	const user = await signinWithEmailPassword(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"Login successful"
	);
});

const me = asyncHandler(async (req, res) => {
	const user = await getCurrentUser(req.user.sub);
	if (!user) {
		const error = new Error("Authenticated user not found");
		error.statusCode = 404;
		throw error;
	}

	return successResponse(res, { user }, "Authenticated user fetched");
});

const refresh = asyncHandler(async (req, res) => {
	const refreshToken = req.body.refreshToken || req.body.refresh_token;
	const tokens = await refreshAuthTokens({ refreshToken });

	return successResponse(
		res,
		{
			tokens,
		},
		"Token refreshed"
	);
});

const logout = asyncHandler(async (req, res) => {
	const refreshToken = req.body.refreshToken || req.body.refresh_token;
	await logoutWithRefreshToken({ refreshToken });

	return res.status(204).send();
});

const updateMe = asyncHandler(async (req, res) => {
	const displayName = req.body.displayName ?? req.body.display_name;
	const avatarUrl = req.body.avatarUrl ?? req.body.avatar_url;

	const user = await updateCurrentUserProfile(req.user.sub, {
		displayName,
		avatarUrl,
	});

	return successResponse(res, { user }, "Authenticated user updated");
});

module.exports = {
	signup,
	signin,
	me,
	refresh,
	logout,
	updateMe,
};
