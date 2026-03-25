const jwt = require("jsonwebtoken");
const { JWT_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN } = require("../config/constants");

const generateAccessToken = (payload) =>
	jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn: JWT_EXPIRES_IN,
	});

const generateRefreshToken = (payload) =>
	jwt.sign(payload, process.env.JWT_SECRET, {
		expiresIn: JWT_REFRESH_EXPIRES_IN,
	});

const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

module.exports = {
	generateAccessToken,
	generateRefreshToken,
	verifyToken,
};
