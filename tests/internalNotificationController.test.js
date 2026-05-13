jest.mock("../app/utils/logger", () => ({
	info: jest.fn(),
	error: jest.fn(),
}));

jest.mock("../app/service/webSocketService", () => ({
	broadcastToInstallation: jest.fn(),
	getConnectedClients: jest.fn(() => 2),
}));

const { createMockResponse } = require("./helpers/mockResponse");
const webSocketService = require("../app/service/webSocketService");
const {
	postLanguageValidationNotification,
} = require("../app/controllers/internalNotificationController");

describe("internalNotificationController", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	test("returns 400 for invalid payload type", async () => {
		const req = { body: { type: "other" } };
		const res = createMockResponse();

		await postLanguageValidationNotification(req, res);

		expect(res.statusCode).toBe(400);
		expect(res.body).toEqual({ success: false, message: "Invalid payload" });
		expect(webSocketService.broadcastToInstallation).not.toHaveBeenCalled();
	});

	test("returns 400 when installationId is missing", async () => {
		const req = { body: { type: "language_validation" } };
		const res = createMockResponse();

		await postLanguageValidationNotification(req, res);

		expect(res.statusCode).toBe(400);
		expect(res.body).toEqual({
			success: false,
			message: "installationId or installation_id required",
		});
		expect(webSocketService.broadcastToInstallation).not.toHaveBeenCalled();
	});

	test("returns 202 and broadcasts for valid payload", async () => {
		const req = {
			body: { type: "language_validation", installationId: "123", value: "ok" },
		};
		const res = createMockResponse();

		await postLanguageValidationNotification(req, res);

		expect(webSocketService.broadcastToInstallation).toHaveBeenCalledWith(
			"123",
			"language_validation",
			req.body
		);
		expect(res.statusCode).toBe(202);
		expect(res.body).toEqual({ success: true });
	});
});
