const successResponse = (res, data, message = "Success", statusCode = 200) => {
	return res.status(statusCode).json({
		success: true,
		message,
		data,
	});
};

const errorResponse = (res, message = "Internal server error", statusCode = 500, details = null) => {
	return res.status(statusCode).json({
		success: false,
		message,
		...(details ? { details } : {}),
	});
};

module.exports = {
	successResponse,
	errorResponse,
};
