const createMockResponse = () => {
	const res = {
		headers: {},
		statusCode: 200,
		body: null,
	};

	res.setHeader = jest.fn((key, value) => {
		res.headers[key] = value;
		return res;
	});

	res.status = jest.fn((code) => {
		res.statusCode = code;
		return res;
	});

	res.json = jest.fn((payload) => {
		res.body = payload;
		return res;
	});

	res.sendStatus = jest.fn((code) => {
		res.statusCode = code;
		return res;
	});

	return res;
};

module.exports = {
	createMockResponse,
};
