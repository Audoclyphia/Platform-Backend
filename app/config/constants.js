const REQUIRED_ENV = [
	"DATABASE_URL",
	"GOOGLE_CLIENT_ID",
	"GOOGLE_CLIENT_SECRET",
	"GITHUB_CLIENT_ID",
	"GITHUB_CLIENT_SECRET",
	"JWT_SECRET",
];

const NODE_ENV = process.env.NODE_ENV || "development";

const parseBoolean = (value, fallback) => {
	if (value === undefined) {
		return fallback;
	}

	const normalized = String(value).trim().toLowerCase();
	if (["1", "true", "yes", "on"].includes(normalized)) {
		return true;
	}

	if (["0", "false", "no", "off"].includes(normalized)) {
		return false;
	}

	return fallback;
};

const parsePositiveInteger = (value, fallback) => {
	const parsed = Number(value);
	if (!Number.isFinite(parsed) || parsed <= 0) {
		return fallback;
	}

	return Math.floor(parsed);
};

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || JWT_SECRET;

module.exports = {
	NODE_ENV,
	PORT: Number(process.env.PORT || 3000),
	FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
	ACCESS_TOKEN_SECRET: JWT_ACCESS_SECRET,
	REFRESH_TOKEN_SECRET: JWT_REFRESH_SECRET,
	JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
	JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "30d",
	JWT_ISSUER: process.env.JWT_ISSUER || "platform-backend",
	JWT_AUDIENCE: process.env.JWT_AUDIENCE || "platform-backend-client",
	DATABASE_SSL_REJECT_UNAUTHORIZED: parseBoolean(
		process.env.DATABASE_SSL_REJECT_UNAUTHORIZED,
		true
	),
	OAUTH_FETCH_TIMEOUT_MS: parsePositiveInteger(process.env.OAUTH_FETCH_TIMEOUT_MS, 10000),
	REQUIRED_ENV,
};
