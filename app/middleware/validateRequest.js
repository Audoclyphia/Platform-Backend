const { errorResponse } = require("../utils/responseFormatter");

const validateRequest = (validator) => (req, res, next) => {
	const validation = validator(req.body);
	if (!validation.isValid) {
		return errorResponse(res, "Validation failed", 400, validation.errors);
	}
	return next();
};

module.exports = validateRequest;
