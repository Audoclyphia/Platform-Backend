const { errorResponse } = require("../utils/responseFormatter");

const normalizeClientKey = (req) => {
	if (req.ip) {
		return req.ip;
	}

	const forwardedFor = req.headers["x-forwarded-for"];
	if (typeof forwardedFor === "string" && forwardedFor.trim().length > 0) {
		return forwardedFor.split(",")[0].trim();
	}

	return req.socket?.remoteAddress || "unknown";
};

const startStoreCleanup = (store) => {
	const interval = setInterval(() => {
		const now = Date.now();
		for (const [key, value] of store.entries()) {
			if (!value || value.expiresAt <= now) {
				store.delete(key);
			}
		}
	}, 60 * 1000);

	if (typeof interval.unref === "function") {
		interval.unref();
	}
};

const createRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 30, message = "Too many requests" } = {}) => {
	const store = new Map();
	startStoreCleanup(store);

	return (req, res, next) => {
		const key = normalizeClientKey(req);
		const now = Date.now();
		const current = store.get(key);

		if (!current || current.expiresAt <= now) {
			store.set(key, { count: 1, expiresAt: now + windowMs });
			res.setHeader("X-RateLimit-Limit", String(max));
			res.setHeader("X-RateLimit-Remaining", String(Math.max(max - 1, 0)));
			return next();
		}

		const remaining = Math.max(max - current.count, 0);
		res.setHeader("X-RateLimit-Limit", String(max));
		res.setHeader("X-RateLimit-Remaining", String(remaining));

		if (current.count >= max) {
			const retryAfterSeconds = Math.max(Math.ceil((current.expiresAt - now) / 1000), 1);
			res.setHeader("Retry-After", String(retryAfterSeconds));
			return errorResponse(res, message, 429);
		}

		current.count += 1;
		store.set(key, current);
		return next();
	};
};

module.exports = {
	createRateLimiter,
};
