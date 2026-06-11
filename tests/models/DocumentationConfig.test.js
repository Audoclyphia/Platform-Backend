const {
	findDocumentationConfigByRepositoryId,
	upsertDocumentationConfig,
	deleteDocumentationConfigByRepository,
} = require("../../app/models/DocumentationConfig");

describe("DocumentationConfig Model", () => {
	describe("deleteDocumentationConfigByRepository", () => {
		test("should execute DELETE query to remove documentation config by repository_id", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 1 });
			const repositoryId = "repo-1";

			const result = await deleteDocumentationConfigByRepository(repositoryId, mockQueryFn);

			expect(result).toBe(1);
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("DELETE FROM documentation_configs"),
				[repositoryId]
			);
		});

		test("should return 0 when config doesn't exist (graceful no-op)", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 0 });
			const repositoryId = "repo-nonexistent";

			const result = await deleteDocumentationConfigByRepository(repositoryId, mockQueryFn);

			expect(result).toBe(0);
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("DELETE FROM documentation_configs"),
				[repositoryId]
			);
		});

		test("should support transaction queryFn parameter", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 1 });
			const mockTxQueryFn = jest.fn().mockResolvedValue({ rowCount: 1 });
			const repositoryId = "repo-1";

			// Call with transaction query function
			await deleteDocumentationConfigByRepository(repositoryId, mockTxQueryFn);

			expect(mockTxQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("DELETE FROM documentation_configs"),
				[repositoryId]
			);
			expect(mockQueryFn).not.toHaveBeenCalled();
		});
	});
});
