const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
const isEmail = (value) => isNonEmptyString(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isValidUrl = (value) => {
	if (!isNonEmptyString(value)) {
		return false;
	}

	try {
		new URL(value);
		return true;
	} catch (error) {
		return false;
	}
};

const validateSignupPayload = (body = {}) => {
	const errors = [];

	if (!isEmail(body.email)) {
		errors.push("email is required and must be a valid email address");
	} else if (body.email.length > 320) {
		errors.push("email must be 320 characters or fewer");
	}

	if (!isNonEmptyString(body.password) || body.password.length < 8 || body.password.length > 128) {
		errors.push("password is required and must be between 8 and 128 characters");
	}

	if (body.displayName !== undefined && !isNonEmptyString(body.displayName)) {
		errors.push("displayName must be a non-empty string when provided");
	} else if (isNonEmptyString(body.displayName) && body.displayName.length > 100) {
		errors.push("displayName must be 100 characters or fewer");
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
	} else if (body.email.length > 320) {
		errors.push("email must be 320 characters or fewer");
	}

	if (!isNonEmptyString(body.password)) {
		errors.push("password is required and must be a non-empty string");
	} else if (body.password.length > 128) {
		errors.push("password must be 128 characters or fewer");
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
	} else if (body.code.length > 2048) {
		errors.push("code must be 2048 characters or fewer");
	}

	if (body.redirectUri !== undefined && !isValidUrl(body.redirectUri)) {
		errors.push("redirectUri must be a valid URL when provided");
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