const { errorResponse } = require("../utils/responseFormatter");

const stores = new Map();

const createRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 30, message = "Too many requests" } = {}) => {
	return (req, res, next) => {
		const key = req.ip || req.headers["x-forwarded-for"] || "unknown";
		const now = Date.now();
		const current = stores.get(key);

		if (!current || current.expiresAt <= now) {
			stores.set(key, { count: 1, expiresAt: now + windowMs });
			return next();
		}

		if (current.count >= max) {
			return errorResponse(res, message, 429);
		}

		current.count += 1;
		stores.set(key, current);
		return next();
	};
};

module.exports = {
	createRateLimiter,
};
