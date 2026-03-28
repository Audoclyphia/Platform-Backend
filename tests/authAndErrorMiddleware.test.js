jest.mock("../app/utils/jwt", () => ({
	verifyAccessToken: jest.fn(),
}));

jest.mock("../app/utils/logger", () => ({
	error: jest.fn(),
}));

const { verifyAccessToken } = require("../app/utils/jwt");
const { authenticate } = require("../app/middleware/auth");
const { errorHandler } = require("../app/middleware/errorHandler");
const { createMockResponse } = require("./helpers/mockResponse");

const createRequest = (authorization) => ({
	headers: authorization ? { authorization } : {},
	originalUrl: "/api/test",
	method: "GET",
});

describe("auth middleware", () => {
	test("rejects malformed authorization header", () => {
		const req = createRequest("Token abc");
		const res = createMockResponse();
		const next = jest.fn();

		authenticate(req, res, next);

		expect(next).not.toHaveBeenCalled();
		expect(res.statusCode).toBe(401);
		expect(res.body.success).toBe(false);
	});

	test("accepts valid bearer token payload with subject", () => {
		verifyAccessToken.mockReturnValue({ sub: "user-123", email: "user@example.com" });
		const req = createRequest("Bearer valid-token");
		const res = createMockResponse();
		const next = jest.fn();

		authenticate(req, res, next);

		expect(next).toHaveBeenCalledTimes(1);
		expect(req.user).toMatchObject({ sub: "user-123" });
	});

	test("rejects token payload without subject", () => {
		verifyAccessToken.mockReturnValue({ email: "user@example.com" });
		const req = createRequest("Bearer valid-token");
		const res = createMockResponse();
		const next = jest.fn();

		authenticate(req, res, next);

		expect(next).not.toHaveBeenCalled();
		expect(res.statusCode).toBe(401);
		expect(res.body.message).toBe("Invalid token payload");
	});
});

describe("error middleware", () => {
	test("sanitizes internal server errors", () => {
		const req = createRequest();
		const res = createMockResponse();
		const err = new Error("database connection failed with sensitive details");

		errorHandler(err, req, res, jest.fn());

		expect(res.statusCode).toBe(500);
		expect(res.body.message).toBe("Internal server error");
	});

	test("preserves message for client errors", () => {
		const req = createRequest();
		const res = createMockResponse();
		const err = new Error("Invalid OAuth code");
		err.statusCode = 400;

		errorHandler(err, req, res, jest.fn());

		expect(res.statusCode).toBe(400);
		expect(res.body.message).toBe("Invalid OAuth code");
	});
});
