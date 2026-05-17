const { handlePlatformSync } = require("../app/consumers/platformSyncConsumer");
const repositoryService = require("../app/service/repositoryService");
const mqService = require("../app/service/mqService");
const logger = require("../app/utils/logger");

jest.mock("../app/service/repositoryService", () => ({
	deleteInstallationData: jest.fn(),
	syncRepositoriesForIntegration: jest.fn(),
}));

jest.mock("../app/service/mqService", () => ({
	connect: jest.fn(),
	channel: {
		assertQueue: jest.fn(),
		sendToQueue: jest.fn().mockReturnValue(true), // Mock enqueue success
	},
}));

jest.mock("../app/utils/logger", () => ({
	info: jest.fn(),
	warn: jest.fn(),
	error: jest.fn(),
}));

describe("platformSyncConsumer", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	test("executes fast-path deletion and acknowledges successfully when installation_deleted is true", async () => {
		repositoryService.deleteInstallationData.mockResolvedValueOnce({
			deletedRepositories: 2,
			installationDeleted: true,
		});

		const payload = {
			installation_id: "inst-999",
			delivery_id: "del-123",
			user_id: "user-456",
			repositories: [], // Empty repos are now valid if installation_deleted is true
			removed_repository_ids: [],
			installation_deleted: true,
		};

		const context = { correlationId: "corr-789" };

		const result = await handlePlatformSync(payload, context);

		// Verifications
		expect(repositoryService.deleteInstallationData).toHaveBeenCalledWith({ installationId: "inst-999" });
		expect(repositoryService.syncRepositoriesForIntegration).not.toHaveBeenCalled();
		
		// Verifying the acknowledgment
		expect(mqService.channel.sendToQueue).toHaveBeenCalledTimes(1);
		const callArgs = mqService.channel.sendToQueue.mock.calls[0];
		expect(callArgs[0]).toBe("github-integration.sync.ack");
		
		// Verify acknowledgment payload
		const sentPayload = JSON.parse(callArgs[1].toString());
		expect(sentPayload.status).toBe("SUCCESS");
		expect(sentPayload.installation_id).toBe("inst-999");
		expect(sentPayload.message).toBe("Installation deleted successfully");

		expect(result).toEqual({ deletedRepositories: 2, installationDeleted: true });
	});

	test("throws 400 error if installation_deleted is false and arrays are empty", async () => {
		const payload = {
			installation_id: "inst-999",
			repositories: [],
			removed_repository_ids: [],
			installation_deleted: false,
		};

		const context = { correlationId: "corr-111" };

		await expect(handlePlatformSync(payload, context)).rejects.toThrow("repositories or removed_repository_ids array must be non-empty");
	});
});
