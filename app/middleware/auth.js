const { verifyToken } = require("../utils/jwt");
const { errorResponse } = require("../utils/responseFormatter");

const authenticate = (req, res, next) => {
	const authHeader = req.headers.authorization;
	if (!authHeader || !authHeader.startsWith("Bearer ")) {
		return errorResponse(res, "Authorization token is required", 401);
	}

	const token = authHeader.split(" ")[1];
	try {
		const payload = verifyToken(token);
		req.user = payload;
		return next();
	} catch (error) {
		return errorResponse(res, "Invalid or expired token", 401);
	}
};

module.exports = {
	authenticate,
};
