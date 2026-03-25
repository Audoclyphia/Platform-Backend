const logger = require("../utils/logger");
const { errorResponse } = require("../utils/responseFormatter");

const notFoundHandler = (req, res) => {
	return errorResponse(res, "Route not found", 404);
};

const errorHandler = (err, req, res, next) => {
	logger.error({ err, path: req.originalUrl, method: req.method }, "Unhandled API error");
	const statusCode = err.statusCode || 500;
	const message = err.message || "Internal server error";
	return errorResponse(res, message, statusCode);
};

module.exports = {
	notFoundHandler,
	errorHandler,
};
