const { createRateLimiter } = require("../app/middleware/rateLimiter");
const { createMockResponse } = require("./helpers/mockResponse");

const createRequest = () => ({
	ip: "203.0.113.7",
	headers: {},
	socket: {},
});

describe("rate limiter", () => {
	test("blocks requests after max attempts and sets retry headers", () => {
		const limiter = createRateLimiter({
			windowMs: 30_000,
			max: 2,
			message: "Too many requests",
		});

		const next = jest.fn();

		limiter(createRequest(), createMockResponse(), next);
		limiter(createRequest(), createMockResponse(), next);

		const blockedResponse = createMockResponse();
		limiter(createRequest(), blockedResponse, next);

		expect(next).toHaveBeenCalledTimes(2);
		expect(blockedResponse.statusCode).toBe(429);
		expect(blockedResponse.body).toMatchObject({
			success: false,
			message: "Too many requests",
		});
		expect(blockedResponse.headers["Retry-After"]).toBeDefined();
		expect(blockedResponse.headers["X-RateLimit-Limit"]).toBe("2");
		expect(blockedResponse.headers["X-RateLimit-Remaining"]).toBe("0");
	});
});
