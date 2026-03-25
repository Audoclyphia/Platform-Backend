const { REQUIRED_ENV } = require("./constants");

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
};

module.exports = {
	oauthConfig,
	validateRequiredEnv,
};
