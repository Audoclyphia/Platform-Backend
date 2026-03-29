const crypto = require("crypto");
const { createMockResponse } = require("./helpers/mockResponse");

const loadRequireInternalService = ({
	token = "test-internal-token",
	requireSignature = false,
	signatureTtlMs = 300000,
} = {}) => {
	jest.resetModules();
	let requireInternalService;

	jest.isolateModules(() => {
		jest.doMock("../app/config/constants", () => ({
			INTERNAL_SERVICE_TOKEN: token,
			INTERNAL_SERVICE_REQUIRE_SIGNATURE: requireSignature,
			INTERNAL_SERVICE_SIGNATURE_TTL_MS: signatureTtlMs,
		}));

		({ requireInternalService } = require("../app/middleware/internalAuth"));
	});

	return requireInternalService;
};

const buildSignature = ({ token, timestamp, method, path }) =>
	crypto
		.createHmac("sha256", token)
		.update(`${timestamp}.${method}.${path}`, "utf8")
		.digest("hex");

const createRequest = ({ headers = {}, method = "POST", originalUrl = "/api/repositories/internal/sync" } = {}) => ({
	headers,
	method,
	originalUrl,
});

describe("internal service auth middleware", () => {
	test("allows valid token in compatibility mode", () => {
		const requireInternalService = loadRequireInternalService({
			token: "compat-token",
			requireSignature: false,
		});
		const req = createRequest({
			headers: {
				"x-internal-service-token": "compat-token",
			},
		});
		const res = createMockResponse();
		const next = jest.fn();

		requireInternalService(req, res, next);

		expect(next).toHaveBeenCalledTimes(1);
		expect(res.statusCode).toBe(200);
	});

	test("rejects requests with invalid signature when signature is required", () => {
		const requireInternalService = loadRequireInternalService({
			token: "signed-token",
			requireSignature: true,
		});
		const now = Date.now();
		const req = createRequest({
			headers: {
				"x-internal-service-token": "signed-token",
				"x-internal-timestamp": String(now),
				"x-internal-signature": "invalid-signature",
			},
		});
		const res = createMockResponse();
		const next = jest.fn();

		requireInternalService(req, res, next);

		expect(next).not.toHaveBeenCalled();
		expect(res.statusCode).toBe(401);
		expect(res.body.message).toBe("Invalid internal request signature");
	});

	test("accepts valid signed request", () => {
		const token = "signed-token";
		const requireInternalService = loadRequireInternalService({
			token,
			requireSignature: true,
		});
		const timestamp = String(Date.now());
		const method = "POST";
		const originalUrl = "/api/repositories/internal/sync";
		const signature = buildSignature({ token, timestamp, method, path: originalUrl });
		const req = createRequest({
			method,
			originalUrl,
			headers: {
				"x-internal-service-token": token,
				"x-internal-timestamp": timestamp,
				"x-internal-signature": signature,
			},
		});
		const res = createMockResponse();
		const next = jest.fn();

		requireInternalService(req, res, next);

		expect(next).toHaveBeenCalledTimes(1);
		expect(res.statusCode).toBe(200);
	});
});
