const {
	disconnectRepositoriesByInstallationId,
	findUnassignedRepositoryByInstallationAndGithub,
	updateRepository,
} = require("../../app/models/Repository");

describe("Repository Model", () => {
	describe("disconnectRepositoriesByInstallationId", () => {
		test("should execute UPDATE query to set status to uninstalled", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 3 });
			const installationId = "555";

			const result = await disconnectRepositoriesByInstallationId({ installationId }, mockQueryFn);

			expect(result).toBe(3);
			// Using regex to handle whitespace/tabs in the SQL string
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringMatching(/UPDATE\s+repositories\s+SET\s+status\s*=\s*'uninstalled'/i),
				[installationId]
			);
		});
	});

	describe("findUnassignedRepositoryByInstallationAndGithub", () => {
		test("should look up by github_repo_id and ignore installation_id", async () => {
			const mockRow = { id: "repo-1" };
			const mockQueryFn = jest.fn().mockResolvedValue({ rows: [mockRow] });

			const result = await findUnassignedRepositoryByInstallationAndGithub(
				{ githubRepoId: 12345, queryFn: mockQueryFn }
			);

			expect(result).toBe(mockRow);
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("WHERE github_repo_id = $1"),
				[12345]
			);
		});
	});

	describe("updateRepository", () => {
		test("should update installation_id when provided", async () => {
			const mockRow = { id: "repo-1", installation_id: 134485227 };
			const mockQueryFn = jest.fn().mockResolvedValue({ rows: [mockRow] });

			const result = await updateRepository({
				repositoryId: "repo-1",
				installationId: 134485227,
				status: "pending",
				queryFn: mockQueryFn,
			});

			expect(result).toBe(mockRow);
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("installation_id = $1"),
				[134485227, "pending", "repo-1"]
			);
		});
	});
});
