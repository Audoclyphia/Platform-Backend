const { suspendGitHubInstallation } = require("../../app/models/GitHubInstallation");

describe("GitHubInstallation Model", () => {
	describe("suspendGitHubInstallation", () => {
		test("should execute UPDATE query with correct parameters", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rows: [{ id: 1 }] });
			const installationId = "12345";

			const result = await suspendGitHubInstallation({ installationId }, mockQueryFn);

			expect(result).toBe(true);
			// Using regex to handle whitespace/tabs in the SQL string
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringMatching(/UPDATE\s+github_installations\s+SET\s+suspended_at\s*=\s*NOW\(\)/i),
				[installationId]
			);
		});

		test("should return false if no row was updated", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rows: [] });
			const result = await suspendGitHubInstallation({ installationId: "999" }, mockQueryFn);
			expect(result).toBe(false);
		});
	});
});
