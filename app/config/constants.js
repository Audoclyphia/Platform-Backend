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
	INTERNAL_SERVICE_TOKEN: process.env.INTERNAL_SERVICE_TOKEN || "",
	INTERNAL_SERVICE_REQUIRE_SIGNATURE: parseBoolean(
		process.env.INTERNAL_SERVICE_REQUIRE_SIGNATURE,
		false
	),
	INTERNAL_SERVICE_SIGNATURE_TTL_MS: parsePositiveInteger(
		process.env.INTERNAL_SERVICE_SIGNATURE_TTL_MS,
		5 * 60 * 1000
	),
	RABBITMQ_URL: process.env.RABBITMQ_URL || "amqp://localhost:5672",
	MQ_INTEGRATION_QUEUE: process.env.MQ_INTEGRATION_QUEUE || "audoc_integration",
	MQ_INDEXING_QUEUE: process.env.MQ_INDEXING_QUEUE || "audoc_indexing",
	MQ_PLATFORM_SYNC_QUEUE: process.env.MQ_PLATFORM_SYNC_QUEUE || "audoc_platform_sync",
	MQ_AUDOC_BACKEND_QUEUE: process.env.MQ_AUDOC_BACKEND_QUEUE || "audoc_backend",
	MQ_DEAD_LETTER_QUEUE:
		process.env.MQ_DEAD_LETTER_QUEUE || "audoc_dead_letter",
	MQ_PUBLISH_PERSISTENT: parseBoolean(process.env.MQ_PUBLISH_PERSISTENT, true),
	RABBITMQ_CONNECT_RETRIES: parsePositiveInteger(process.env.RABBITMQ_CONNECT_RETRIES, 5),
	RABBITMQ_RETRY_DELAY_MS: parsePositiveInteger(process.env.RABBITMQ_RETRY_DELAY_MS, 5000),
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
