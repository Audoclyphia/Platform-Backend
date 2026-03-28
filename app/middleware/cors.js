const { FRONTEND_URL } = require("../config/constants");

const allowedOrigins = FRONTEND_URL.split(",")
	.map((origin) => origin.trim())
	.filter((origin) => origin.length > 0);

const corsMiddleware = (req, res, next) => {
	const requestOrigin = req.headers.origin;
	const matchedOrigin = requestOrigin && allowedOrigins.includes(requestOrigin) ? requestOrigin : null;

	if (matchedOrigin) {
		res.header("Access-Control-Allow-Origin", matchedOrigin);
		res.header("Vary", "Origin");
	}

	res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
	res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
	if (req.method === "OPTIONS") {
		return res.sendStatus(204);
	}
	return next();
};

module.exports = corsMiddleware;
