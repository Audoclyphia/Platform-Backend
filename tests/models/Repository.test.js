const {
	disconnectRepositoriesByInstallationId,
	findUnassignedRepositoryByInstallationAndGithub,
	updateRepository,
	removeRepositoriesFromProject,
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

	describe("removeRepositoriesFromProject", () => {
		test("should delete documentation configs before unlinking repositories (multiple repos)", async () => {
			const mockQueryFn = jest.fn()
				.mockResolvedValueOnce({ rows: [{ id: "repo-1" }, { id: "repo-2" }] }) // SELECT repos
				.mockResolvedValueOnce({ rowCount: 2 }); // UPDATE repositories
			const projectId = "proj-1";
			const mockDeleteDocConfig = jest.fn().mockResolvedValue({ rowCount: 1 });

			await removeRepositoriesFromProject(projectId, mockQueryFn, mockDeleteDocConfig);

			expect(mockQueryFn).toHaveBeenCalledTimes(2); // SELECT + UPDATE
			expect(mockDeleteDocConfig).toHaveBeenCalledTimes(2);
			expect(mockDeleteDocConfig).toHaveBeenCalledWith("repo-1", mockQueryFn);
			expect(mockDeleteDocConfig).toHaveBeenCalledWith("repo-2", mockQueryFn);
			expect(mockQueryFn).toHaveBeenNthCalledWith(1,
				expect.stringContaining("SELECT id FROM repositories WHERE project_id = $1"),
				[projectId]
			);
			expect(mockQueryFn).toHaveBeenNthCalledWith(2,
				expect.stringMatching(/UPDATE\s+repositories\s+SET\s+project_id\s*=\s*NULL/i),
				[projectId]
			);
		});

		test("should delete documentation config for single repository (loop with 1 iteration)", async () => {
			const mockQueryFn = jest.fn()
				.mockResolvedValueOnce({ rows: [{ id: "repo-1" }] }) // SELECT repos
				.mockResolvedValueOnce({ rowCount: 1 }); // UPDATE repositories
			const projectId = "proj-1";
			const mockDeleteDocConfig = jest.fn().mockResolvedValue({ rowCount: 1 });

			await removeRepositoriesFromProject(projectId, mockQueryFn, mockDeleteDocConfig);

			expect(mockQueryFn).toHaveBeenCalledTimes(2); // SELECT + UPDATE
			expect(mockDeleteDocConfig).toHaveBeenCalledTimes(1);
			expect(mockDeleteDocConfig).toHaveBeenCalledWith("repo-1", mockQueryFn);
			expect(mockQueryFn).toHaveBeenNthCalledWith(1,
				expect.stringContaining("SELECT id FROM repositories WHERE project_id = $1"),
				[projectId]
			);
			expect(mockQueryFn).toHaveBeenNthCalledWith(2,
				expect.stringMatching(/UPDATE\s+repositories\s+SET\s+project_id\s*=\s*NULL/i),
				[projectId]
			);
		});

		test("should handle project with no repositories gracefully (loop with 0 iterations)", async () => {
			const mockQueryFn = jest.fn()
				.mockResolvedValueOnce({ rows: [] }) // SELECT repos (empty)
				.mockResolvedValueOnce({ rowCount: 0 }); // UPDATE repositories
			const projectId = "proj-empty";
			const mockDeleteDocConfig = jest.fn().mockResolvedValue({ rowCount: 1 });

			await removeRepositoriesFromProject(projectId, mockQueryFn, mockDeleteDocConfig);

			expect(mockQueryFn).toHaveBeenCalledTimes(2); // SELECT + UPDATE (no DELETE doc configs since no repos)
			expect(mockDeleteDocConfig).not.toHaveBeenCalled();
			expect(mockQueryFn).toHaveBeenNthCalledWith(1,
				expect.stringContaining("SELECT id FROM repositories WHERE project_id = $1"),
				[projectId]
			);
			expect(mockQueryFn).toHaveBeenNthCalledWith(2,
				expect.stringMatching(/UPDATE\s+repositories\s+SET\s+project_id\s*=\s*NULL/i),
				[projectId]
			);
		});

		test("should work without deleteDocumentationConfigFn parameter (skip branch)", async () => {
			const mockQueryFn = jest.fn()
				.mockResolvedValueOnce({ rows: [{ id: "repo-1" }] }) // SELECT repos
				.mockResolvedValueOnce({ rowCount: 1 }); // UPDATE repositories
			const projectId = "proj-1";

			await removeRepositoriesFromProject(projectId, mockQueryFn, null);

			expect(mockQueryFn).toHaveBeenCalledTimes(2); // SELECT + UPDATE (no DELETE doc configs since function not provided)
			expect(mockQueryFn).toHaveBeenNthCalledWith(1,
				expect.stringContaining("SELECT id FROM repositories WHERE project_id = $1"),
				[projectId]
			);
			expect(mockQueryFn).toHaveBeenNthCalledWith(2,
				expect.stringMatching(/UPDATE\s+repositories\s+SET\s+project_id\s*=\s*NULL/i),
				[projectId]
			);
		});

		test("should handle deleteDocumentationConfigFn error gracefully", async () => {
			const mockQueryFn = jest.fn()
				.mockResolvedValueOnce({ rows: [{ id: "repo-1" }] }) // SELECT repos
				.mockResolvedValueOnce({ rowCount: 1 }); // UPDATE repositories
			const projectId = "proj-1";
			const mockDeleteDocConfig = jest.fn().mockRejectedValue(new Error("Database error"));

			await expect(removeRepositoriesFromProject(projectId, mockQueryFn, mockDeleteDocConfig))
				.rejects.toThrow("Database error");

			expect(mockDeleteDocConfig).toHaveBeenCalledTimes(1);
		});
	});
});
