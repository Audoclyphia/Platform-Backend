const {
	deleteInstallationData,
	syncRepositoriesForIntegration
} = require("../app/service/repositoryService");
const db = require("../app/config/database");
const RepositoryModel = require("../app/models/Repository");
const GitHubInstallationModel = require("../app/models/GitHubInstallation");

jest.mock("../app/config/database", () => ({
	withTransaction: jest.fn(async (cb) => {
		const mockTxQueryFn = jest.fn();
		return await cb(mockTxQueryFn);
	}),
}));

jest.mock("../app/models/Repository", () => ({
	disconnectRepositoriesByInstallationId: jest.fn(),
	deleteRepositoryByInstallationAndGithub: jest.fn(),
}));

jest.mock("../app/models/GitHubInstallation", () => ({
	suspendGitHubInstallation: jest.fn(),
	upsertGitHubInstallation: jest.fn(),
	findGitHubInstallationById: jest.fn(),
	createGitHubInstallationPlaceholder: jest.fn(),
}));

describe("repositoryService (Soft Cleanup & ACID)", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("deleteInstallationData", () => {
		test("should wrap execution in a transaction and sequentially disconnect repos then suspend installation", async () => {
			RepositoryModel.disconnectRepositoriesByInstallationId.mockResolvedValueOnce(5);
			GitHubInstallationModel.suspendGitHubInstallation.mockResolvedValueOnce(true);

			const result = await deleteInstallationData({ installationId: "inst-123" });

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(RepositoryModel.disconnectRepositoriesByInstallationId).toHaveBeenCalledWith(
				{ installationId: "inst-123" },
				expect.any(Function)
			);
			expect(GitHubInstallationModel.suspendGitHubInstallation).toHaveBeenCalledWith(
				{ installationId: "inst-123" },
				expect.any(Function)
			);
			expect(result).toEqual({ disconnectedRepositories: 5, installationSuspended: true });
		});

		test("should bubble up errors and rollback if suspendGitHubInstallation fails", async () => {
			RepositoryModel.disconnectRepositoriesByInstallationId.mockResolvedValueOnce(2);
			GitHubInstallationModel.suspendGitHubInstallation.mockRejectedValueOnce(new Error("DB Error"));

			await expect(deleteInstallationData({ installationId: "inst-fail" }))
				.rejects.toThrow("DB Error");

			expect(RepositoryModel.disconnectRepositoriesByInstallationId).toHaveBeenCalledTimes(1);
			expect(GitHubInstallationModel.suspendGitHubInstallation).toHaveBeenCalledTimes(1);
		});
	});

	describe("syncRepositoriesForIntegration", () => {
		test("should reject missing or empty repository arrays", async () => {
			await expect(syncRepositoriesForIntegration({ 
				installationId: 1, 
				repositories: [] 
			})).rejects.toThrow("must be non-empty");
		});

		test("should wrap operations in a transaction", async () => {
			await syncRepositoriesForIntegration({
				installationId: 123,
				repositories: [],
				removedRepositoryIds: ["456"]
			});

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(RepositoryModel.deleteRepositoryByInstallationAndGithub).toHaveBeenCalledWith(
				{ installationId: 123, githubRepoId: 456 },
				expect.any(Function)
			);
		});
	});
});
