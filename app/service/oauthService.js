const { oauthConfig } = require("../config/oauth");
const { OAUTH_FETCH_TIMEOUT_MS } = require("../config/constants");
const { createUser, findUserByEmail, findUserById } = require("../models/User");
const {
	createOAuthProvider,
	findOAuthProvider,
	updateOAuthProviderToken,
} = require("../models/OAuthProvider");

const githubProviderName = "github";
const googleProviderName = "google";

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const normalizeEmail = (value) => value.trim().toLowerCase();

const normalizeAndValidateUrl = (urlValue, fieldName) => {
	try {
		return new URL(urlValue).toString();
	} catch (error) {
		throw createHttpError(`${fieldName} must be a valid URL`, 400);
	}
};

const resolveRedirectUri = ({ redirectUri, configuredRedirectUri, providerName }) => {
	const configuredUri = normalizeAndValidateUrl(configuredRedirectUri, `${providerName} callback URL`);
	if (!redirectUri) {
		return configuredUri;
	}

	const providedUri = normalizeAndValidateUrl(redirectUri, `${providerName} redirectUri`);
	if (providedUri !== configuredUri) {
		throw createHttpError(`${providerName} redirectUri is not allowed`, 400);
	}

	return providedUri;
};

const fetchWithTimeout = async (url, options, providerName) => {
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), OAUTH_FETCH_TIMEOUT_MS);

	try {
		return await fetch(url, {
			...options,
			signal: controller.signal,
		});
	} catch (error) {
		if (error.name === "AbortError") {
			throw createHttpError(`${providerName} request timed out`, 504);
		}

		throw createHttpError(`Failed to communicate with ${providerName}`, 502);
	} finally {
		clearTimeout(timeout);
	}
};

const parseJsonBody = async (response, providerName) => {
	try {
		return await response.json();
	} catch (error) {
		throw createHttpError(`${providerName} returned an invalid JSON response`, 502);
	}
};

const exchangeCodeForGithubToken = async ({ code, redirectUri }) => {
	const allowedRedirectUri = resolveRedirectUri({
		redirectUri,
		configuredRedirectUri: oauthConfig.github.callbackUrl,
		providerName: "GitHub",
	});

	const response = await fetchWithTimeout(
		oauthConfig.github.tokenUrl,
		{
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			"User-Agent": "Audoclyphia-Platform",
		},
		body: JSON.stringify({
			client_id: oauthConfig.github.clientId,
			client_secret: oauthConfig.github.clientSecret,
			code,
			redirect_uri: allowedRedirectUri,
		}),
		},
		"GitHub OAuth"
	);

	const data = await parseJsonBody(response, "GitHub OAuth");

	if (!response.ok) {
		throw createHttpError("Failed to exchange GitHub authorization code", 400);
	}

	if (!data.access_token) {
		throw createHttpError("GitHub access token not returned", 400);
	}

	return {
		accessToken: data.access_token,
		refreshToken: data.refresh_token || null,
		scopes: data.scope || null,
		tokenType: data.token_type || "bearer",
	};
};

const fetchGithubProfile = async (accessToken) => {
	const [userRes, emailsRes] = await Promise.all([
		fetchWithTimeout(
			oauthConfig.github.userUrl,
			{
			headers: {
				Authorization: `Bearer ${accessToken}`,
				Accept: "application/vnd.github+json",
				"User-Agent": "Audoclyphia-Platform",
			},
			},
			"GitHub user API"
		),
		fetchWithTimeout(
			oauthConfig.github.emailsUrl,
			{
			headers: {
				Authorization: `Bearer ${accessToken}`,
				Accept: "application/vnd.github+json",
				"User-Agent": "Audoclyphia-Platform",
			},
			},
			"GitHub email API"
		),
	]);

	if (!userRes.ok) {
		throw createHttpError("Failed to fetch GitHub user profile", 400);
	}

	const user = await parseJsonBody(userRes, "GitHub user API");
	const emails = emailsRes.ok ? await parseJsonBody(emailsRes, "GitHub email API") : [];
	const primaryEmail = Array.isArray(emails)
		? emails.find((email) => email.primary && email.verified) || emails.find((email) => email.verified)
		: null;

	const email = user.email || (primaryEmail ? primaryEmail.email : null);

	if (!email) {
		throw createHttpError("GitHub account does not expose a verified email", 400);
	}

	return {
		providerUserId: String(user.id),
		email: normalizeEmail(email),
		displayName: user.name || user.login,
		avatarUrl: user.avatar_url || null,
	};
};

const signupWithGithub = async ({ code, redirectUri }) => {
	const tokenData = await exchangeCodeForGithubToken({ code, redirectUri });
	const profile = await fetchGithubProfile(tokenData.accessToken);

	const existingProvider = await findOAuthProvider({
		provider: githubProviderName,
		providerUserId: profile.providerUserId,
	});

	if (existingProvider) {
		throw createHttpError("GitHub account is already registered. Use login API.", 409);
	}

	const existingUser = await findUserByEmail(profile.email);
	if (existingUser) {
		throw createHttpError("Email already registered. Use login API.", 409);
	}

	const user = await createUser({
		email: profile.email,
		displayName: profile.displayName,
		avatarUrl: profile.avatarUrl,
	});

	await createOAuthProvider({
		userId: user.id,
		provider: githubProviderName,
		providerUserId: profile.providerUserId,
		accessToken: tokenData.accessToken,
		refreshToken: tokenData.refreshToken,
		scopes: tokenData.scopes,
		tokenExpiresAt: null,
	});

	return user;
};

const loginWithGithub = async ({ code, redirectUri }) => {
	const tokenData = await exchangeCodeForGithubToken({ code, redirectUri });
	const profile = await fetchGithubProfile(tokenData.accessToken);

	const provider = await findOAuthProvider({
		provider: githubProviderName,
		providerUserId: profile.providerUserId,
	});

	if (!provider) {
		throw createHttpError("GitHub account is not registered. Use signup API.", 404);
	}

	await updateOAuthProviderToken({
		id: provider.id,
		accessToken: tokenData.accessToken,
		refreshToken: tokenData.refreshToken,
		tokenExpiresAt: null,
		scopes: tokenData.scopes,
	});

	const user = await findUserById(provider.user_id);
	if (!user) {
		throw createHttpError("User account linked to GitHub provider was not found", 404);
	}

	return user;
};

const exchangeCodeForGoogleToken = async ({ code, redirectUri }) => {
	const allowedRedirectUri = resolveRedirectUri({
		redirectUri,
		configuredRedirectUri: oauthConfig.google.callbackUrl,
		providerName: "Google",
	});

	const params = new URLSearchParams({
		client_id: oauthConfig.google.clientId,
		client_secret: oauthConfig.google.clientSecret,
		code,
		grant_type: "authorization_code",
		redirect_uri: allowedRedirectUri,
	});

	const response = await fetchWithTimeout(
		oauthConfig.google.tokenUrl,
		{
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
			},
			body: params.toString(),
		},
		"Google OAuth"
	);

	if (!response.ok) {
		throw createHttpError("Failed to exchange Google authorization code", 400);
	}

	const data = await parseJsonBody(response, "Google OAuth");
	if (!data.access_token) {
		throw createHttpError("Google access token not returned", 400);
	}

	return {
		accessToken: data.access_token,
		refreshToken: data.refresh_token || null,
		scopes: data.scope || null,
		tokenExpiresAt: data.expires_in ? new Date(Date.now() + Number(data.expires_in) * 1000) : null,
	};
};

const fetchGoogleProfile = async (accessToken) => {
	const userRes = await fetchWithTimeout(
		oauthConfig.google.userUrl,
		{
			headers: {
				Authorization: `Bearer ${accessToken}`,
				Accept: "application/json",
			},
		},
		"Google user API"
	);

	if (!userRes.ok) {
		throw createHttpError("Failed to fetch Google user profile", 400);
	}

	const user = await parseJsonBody(userRes, "Google user API");

	if (!user.email || user.email_verified === false) {
		throw createHttpError("Google account does not expose a verified email", 400);
	}

	return {
		providerUserId: String(user.sub),
		email: normalizeEmail(user.email),
		displayName: user.name || user.email,
		avatarUrl: user.picture || null,
	};
};

const signupWithGoogle = async ({ code, redirectUri }) => {
	const tokenData = await exchangeCodeForGoogleToken({ code, redirectUri });
	const profile = await fetchGoogleProfile(tokenData.accessToken);

	const existingProvider = await findOAuthProvider({
		provider: googleProviderName,
		providerUserId: profile.providerUserId,
	});

	if (existingProvider) {
		throw createHttpError("Google account is already registered. Use login API.", 409);
	}

	const existingUser = await findUserByEmail(profile.email);
	if (existingUser) {
		throw createHttpError("Email already registered. Use login API.", 409);
	}

	const user = await createUser({
		email: profile.email,
		displayName: profile.displayName,
		avatarUrl: profile.avatarUrl,
	});

	await createOAuthProvider({
		userId: user.id,
		provider: googleProviderName,
		providerUserId: profile.providerUserId,
		accessToken: tokenData.accessToken,
		refreshToken: tokenData.refreshToken,
		scopes: tokenData.scopes,
		tokenExpiresAt: tokenData.tokenExpiresAt,
	});

	return user;
};

const loginWithGoogle = async ({ code, redirectUri }) => {
	const tokenData = await exchangeCodeForGoogleToken({ code, redirectUri });
	const profile = await fetchGoogleProfile(tokenData.accessToken);

	const provider = await findOAuthProvider({
		provider: googleProviderName,
		providerUserId: profile.providerUserId,
	});

	if (!provider) {
		throw createHttpError("Google account is not registered. Use signup API.", 404);
	}

	await updateOAuthProviderToken({
		id: provider.id,
		accessToken: tokenData.accessToken,
		refreshToken: tokenData.refreshToken,
		tokenExpiresAt: tokenData.tokenExpiresAt,
		scopes: tokenData.scopes,
	});

	const user = await findUserById(provider.user_id);
	if (!user) {
		throw createHttpError("User account linked to Google provider was not found", 404);
	}

	return user;
};

const loginWithGoogleToken = async ({ accessToken }) => {
	const profile = await fetchGoogleProfile(accessToken);

	const provider = await findOAuthProvider({
		provider: googleProviderName,
		providerUserId: profile.providerUserId,
	});

	if (!provider) {
		// Fallback: try to sign up if it's the first time
		return signupWithGoogleToken({ accessToken, profile });
	}

	await updateOAuthProviderToken({
		id: provider.id,
		accessToken: accessToken,
		refreshToken: null, // NextAuth handles refresh
		tokenExpiresAt: null,
		scopes: null,
	});

	const user = await findUserById(provider.user_id);
	if (!user) {
		throw createHttpError("User account linked to Google provider was not found", 404);
	}

	return user;
};

const signupWithGoogleToken = async ({ accessToken }) => {
	const profile = await fetchGoogleProfile(accessToken);

	const existingProvider = await findOAuthProvider({
		provider: googleProviderName,
		providerUserId: profile.providerUserId,
	});

	if (existingProvider) {
		return loginWithGoogleToken({ accessToken });
	}

	let user = await findUserByEmail(profile.email);
	if (!user) {
		user = await createUser({
			email: profile.email,
			displayName: profile.displayName,
			avatarUrl: profile.avatarUrl,
		});
	}

	await createOAuthProvider({
		userId: user.id,
		provider: googleProviderName,
		providerUserId: profile.providerUserId,
		accessToken: accessToken,
		refreshToken: null,
		scopes: null,
		tokenExpiresAt: null,
	});

	return user;
};

const loginWithGithubToken = async ({ accessToken }) => {
	const profile = await fetchGithubProfile(accessToken);

	const provider = await findOAuthProvider({
		provider: githubProviderName,
		providerUserId: profile.providerUserId,
	});

	if (!provider) {
		return signupWithGithubToken({ accessToken });
	}

	await updateOAuthProviderToken({
		id: provider.id,
		accessToken: accessToken,
		refreshToken: null,
		tokenExpiresAt: null,
		scopes: null,
	});

	const user = await findUserById(provider.user_id);
	if (!user) {
		throw createHttpError("User account linked to GitHub provider was not found", 404);
	}

	return user;
};

const signupWithGithubToken = async ({ accessToken }) => {
	const profile = await fetchGithubProfile(accessToken);

	const existingProvider = await findOAuthProvider({
		provider: githubProviderName,
		providerUserId: profile.providerUserId,
	});

	if (existingProvider) {
		return loginWithGithubToken({ accessToken });
	}

	let user = await findUserByEmail(profile.email);
	if (!user) {
		user = await createUser({
			email: profile.email,
			displayName: profile.displayName,
			avatarUrl: profile.avatarUrl,
		});
	}

	await createOAuthProvider({
		userId: user.id,
		provider: githubProviderName,
		providerUserId: profile.providerUserId,
		accessToken: accessToken,
		refreshToken: null,
		scopes: null,
		tokenExpiresAt: null,
	});

	return user;
};

module.exports = {
	signupWithGithub,
	loginWithGithub,
	signupWithGoogle,
	loginWithGoogle,
	loginWithGoogleToken,
	signupWithGoogleToken,
	loginWithGithubToken,
	signupWithGithubToken,
};
