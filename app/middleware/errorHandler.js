const logger = require("../utils/logger");
const { NODE_ENV } = require("../config/constants");
const { errorResponse } = require("../utils/responseFormatter");

const notFoundHandler = (req, res) => {
	return errorResponse(res, "Route not found", 404);
};

const errorHandler = (err, req, res, next) => {
	logger.error({ err, path: req.originalUrl, method: req.method }, "Unhandled API error");
	const rawStatus = Number(err.statusCode);
	const statusCode = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599 ? rawStatus : 500;

	if (statusCode >= 500) {
		const details = NODE_ENV !== "production" ? [err.message] : null;
		return errorResponse(res, "Internal server error", 500, details);
	}

	return errorResponse(res, err.message || "Request failed", statusCode);
};

module.exports = {
	notFoundHandler,
	errorHandler,
};
