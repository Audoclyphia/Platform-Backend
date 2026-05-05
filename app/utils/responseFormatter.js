const camelCase = (str) => str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());

const camelize = (obj) => {
	if (Array.isArray(obj)) return obj.map(camelize);
	if (obj !== null && typeof obj === "object" && !(obj instanceof Date)) {
		return Object.keys(obj).reduce((acc, key) => {
			acc[camelCase(key)] = camelize(obj[key]);
			return acc;
		}, {});
	}
	return obj;
};

const successResponse = (res, data, message = "Success", statusCode = 200) => {
	return res.status(statusCode).json({
		success: true,
		message,
		data: camelize(data),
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
