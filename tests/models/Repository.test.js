const { disconnectRepositoriesByInstallationId } = require("../../app/models/Repository");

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
});
