const { errorResponse } = require("../utils/responseFormatter");

const validateRequest = (validator) => (req, res, next) => {
	const payload = req.body && typeof req.body === "object" ? req.body : {};
	const validation = validator(payload);
	if (!validation.isValid) {
		return errorResponse(res, "Validation failed", 400, validation.errors);
	}
	return next();
};

module.exports = validateRequest;
