const { FRONTEND_URL, NODE_ENV, REQUIRED_ENV } = require("./constants");

const MIN_JWT_SECRET_LENGTH = 32;

const oauthConfig = {
	google: {
		clientId: process.env.GOOGLE_CLIENT_ID,
		clientSecret: process.env.GOOGLE_CLIENT_SECRET,
		callbackUrl: process.env.GOOGLE_CALLBACK_URL,
		tokenUrl: "https://oauth2.googleapis.com/token",
		userUrl: "https://openidconnect.googleapis.com/v1/userinfo",
	},
	github: {
		clientId: process.env.GITHUB_CLIENT_ID,
		clientSecret: process.env.GITHUB_CLIENT_SECRET,
		callbackUrl: process.env.GITHUB_CALLBACK_URL,
		tokenUrl: "https://github.com/login/oauth/access_token",
		userUrl: "https://api.github.com/user",
		emailsUrl: "https://api.github.com/user/emails",
	},
};

const validateRequiredEnv = () => {
	const missing = REQUIRED_ENV.filter((envName) => !process.env[envName]);
	if (missing.length > 0) {
		throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
	}

	const jwtSecrets = ["JWT_SECRET", "JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"];
	for (const secretName of jwtSecrets) {
		const secretValue = process.env[secretName];
		if (secretValue && secretValue.length < MIN_JWT_SECRET_LENGTH) {
			throw new Error(
				`${secretName} must be at least ${MIN_JWT_SECRET_LENGTH} characters for secure token signing`
			);
		}
	}

	const urlsToCheck = [
		["GOOGLE_CALLBACK_URL", oauthConfig.google.callbackUrl],
		["GITHUB_CALLBACK_URL", oauthConfig.github.callbackUrl],
		["FRONTEND_URL", FRONTEND_URL],
	];

	for (const [name, value] of urlsToCheck) {
		let parsedUrl;
		try {
			parsedUrl = new URL(value);
		} catch (error) {
			throw new Error(`${name} must be a valid URL`);
		}

		// Temporarily disabled for local docker compose testing
		// if (NODE_ENV === "production" && parsedUrl.protocol !== "https:") {
		// 	throw new Error(`${name} must use HTTPS in production`);
		// }
	}
};

module.exports = {
	oauthConfig,
	validateRequiredEnv,
};
