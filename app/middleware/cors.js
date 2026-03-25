const { FRONTEND_URL } = require("../config/constants");

const corsMiddleware = (req, res, next) => {
	res.header("Access-Control-Allow-Origin", FRONTEND_URL);
	res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
	res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
	if (req.method === "OPTIONS") {
		return res.sendStatus(204);
	}
	return next();
};

module.exports = corsMiddleware;
