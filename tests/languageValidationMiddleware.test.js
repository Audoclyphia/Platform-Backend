const {
	validatePlatformSyncRepositories,
} = require("../app/middleware/languageValidationMiddleware");

describe("validatePlatformSyncRepositories", () => {
	test("rejects when language_percentages is missing", () => {
		const res = validatePlatformSyncRepositories([
			{
				full_name: "o/r",
			},
		]);
		expect(res.ok).toBe(false);
	});

	test("rejects when language_percentages is empty", () => {
		const res = validatePlatformSyncRepositories([
			{
				full_name: "o/r",
				language_percentages: {},
			},
		]);
		expect(res.ok).toBe(false);
	});

	test("accepts validated repositories", () => {
		const res = validatePlatformSyncRepositories([
			{
				repository_id: "1",
				full_name: "o/r",
				language_percentages: {
					"Python": 100
				},
			},
		]);
		expect(res).toEqual({ ok: true });
	});
});
