const {
	validatePlatformSyncRepositories,
} = require("../app/middleware/languageValidationMiddleware");

describe("validatePlatformSyncRepositories", () => {
	test("rejects when language_validated is false", () => {
		const res = validatePlatformSyncRepositories([
			{
				full_name: "o/r",
				language_validated: false,
				validated_languages: ["python"],
			},
		]);
		expect(res.ok).toBe(false);
	});

	test("rejects when validated_languages empty", () => {
		const res = validatePlatformSyncRepositories([
			{
				full_name: "o/r",
				language_validated: true,
				validated_languages: [],
			},
		]);
		expect(res.ok).toBe(false);
	});

	test("accepts validated repositories", () => {
		const res = validatePlatformSyncRepositories([
			{
				repository_id: "1",
				full_name: "o/r",
				language_validated: true,
				validated_languages: ["Python"],
			},
		]);
		expect(res).toEqual({ ok: true });
	});
});
