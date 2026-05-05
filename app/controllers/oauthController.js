const { successResponse } = require("../utils/responseFormatter");
const asyncHandler = require("../utils/asyncHandler");
const {
	signupWithGithub,
	loginWithGithub,
	signupWithGoogle,
	loginWithGoogle,
	loginWithGoogleToken,
	signupWithGoogleToken,
	loginWithGithubToken,
	signupWithGithubToken,
} = require("../service/oauthService");
const { issueAuthTokens } = require("../service/authService");

const githubSignup = asyncHandler(async (req, res) => {
	const user = await signupWithGithub(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"GitHub signup successful",
		201
	);
});

const githubLogin = asyncHandler(async (req, res) => {
	const user = await loginWithGithub(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"GitHub login successful"
	);
});

const googleSignup = asyncHandler(async (req, res) => {
	const user = await signupWithGoogle(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"Google signup successful",
		201
	);
});

const googleLogin = asyncHandler(async (req, res) => {
	const user = await loginWithGoogle(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"Google login successful"
	);
});

const googleTokenLogin = asyncHandler(async (req, res) => {
	const user = await loginWithGoogleToken(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"Google token login successful"
	);
});

const githubTokenLogin = asyncHandler(async (req, res) => {
	const user = await loginWithGithubToken(req.body);
	const tokens = await issueAuthTokens(user);

	return successResponse(
		res,
		{
			user,
			tokens,
		},
		"GitHub token login successful"
	);
});

module.exports = {
	githubSignup,
	githubLogin,
	googleSignup,
	googleLogin,
	googleTokenLogin,
	githubTokenLogin,
};
