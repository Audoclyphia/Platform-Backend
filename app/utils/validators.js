const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
const isEmail = (value) => isNonEmptyString(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const validateSignupPayload = (body = {}) => {
	const errors = [];

	if (!isEmail(body.email)) {
		errors.push("email is required and must be a valid email address");
	}

	if (!isNonEmptyString(body.password) || body.password.length < 8) {
		errors.push("password is required and must be at least 8 characters");
	}

	if (body.displayName !== undefined && !isNonEmptyString(body.displayName)) {
		errors.push("displayName must be a non-empty string when provided");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateSigninPayload = (body = {}) => {
	const errors = [];

	if (!isEmail(body.email)) {
		errors.push("email is required and must be a valid email address");
	}

	if (!isNonEmptyString(body.password)) {
		errors.push("password is required and must be a non-empty string");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateOAuthCodePayload = (body = {}) => {
	const errors = [];

	if (!isNonEmptyString(body.code)) {
		errors.push("code is required and must be a non-empty string");
	}

	if (body.redirectUri !== undefined && !isNonEmptyString(body.redirectUri)) {
		errors.push("redirectUri must be a non-empty string when provided");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

module.exports = {
	validateSignupPayload,
	validateSigninPayload,
	validateOAuthCodePayload,
};