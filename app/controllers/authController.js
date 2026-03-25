const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const {
	getCurrentUser,
	issueAuthTokens,
	signupWithEmailPassword,
	signinWithEmailPassword,
} = require("../service/authService");

const signup = asyncHandler(async (req, res) => {
	const user = await signupWithEmailPassword(req.body);
	const tokens = issueAuthTokens(user);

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
	const tokens = issueAuthTokens(user);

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

module.exports = {
	signup,
	signin,
	me,
};
