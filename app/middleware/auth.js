const { verifyAccessToken } = require("../utils/jwt");
const { errorResponse } = require("../utils/responseFormatter");

const authenticate = (req, res, next) => {
	const authHeader = req.headers.authorization;
	if (!authHeader) {
		return errorResponse(res, "Authorization token is required", 401);
	}

	const [scheme, token] = authHeader.split(" ");
	if (!scheme || !token || scheme.toLowerCase() !== "bearer") {
		return errorResponse(res, "Authorization header must be in the format: Bearer <token>", 401);
	}

	try {
		const payload = verifyAccessToken(token);
		if (!payload || !payload.sub) {
			return errorResponse(res, "Invalid token payload", 401);
		}

		req.user = payload;
		return next();
	} catch (error) {
		return errorResponse(res, "Invalid or expired token", 401);
	}
};

module.exports = {
	authenticate,
};
