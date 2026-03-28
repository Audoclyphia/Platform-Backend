const jwt = require("jsonwebtoken");
const {
	ACCESS_TOKEN_SECRET,
	JWT_AUDIENCE,
	JWT_EXPIRES_IN,
	JWT_ISSUER,
	JWT_REFRESH_EXPIRES_IN,
	REFRESH_TOKEN_SECRET,
} = require("../config/constants");

const SIGN_OPTIONS = {
	algorithm: "HS256",
	audience: JWT_AUDIENCE,
	issuer: JWT_ISSUER,
};

const VERIFY_OPTIONS = {
	algorithms: ["HS256"],
	audience: JWT_AUDIENCE,
	issuer: JWT_ISSUER,
};

const generateAccessToken = (payload) =>
	jwt.sign(payload, ACCESS_TOKEN_SECRET, {
		...SIGN_OPTIONS,
		expiresIn: JWT_EXPIRES_IN,
	});

const generateRefreshToken = (payload) =>
	jwt.sign(payload, REFRESH_TOKEN_SECRET, {
		...SIGN_OPTIONS,
		expiresIn: JWT_REFRESH_EXPIRES_IN,
	});

const verifyAccessToken = (token) => jwt.verify(token, ACCESS_TOKEN_SECRET, VERIFY_OPTIONS);
const verifyRefreshToken = (token) => jwt.verify(token, REFRESH_TOKEN_SECRET, VERIFY_OPTIONS);

const verifyToken = verifyAccessToken;

module.exports = {
	generateAccessToken,
	generateRefreshToken,
	verifyAccessToken,
	verifyRefreshToken,
	verifyToken,
};
