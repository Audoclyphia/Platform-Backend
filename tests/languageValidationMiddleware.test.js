const {
	validatePlatformSyncRepositories,
} = require("../app/middleware/languageValidationMiddleware");

describe("validatePlatformSyncRepositories", () => {
	// ── Invalid inputs ─────────────────────────────────────────────────────────

	test("rejects when the array is empty", () => {
		const res = validatePlatformSyncRepositories([]);
		expect(res.ok).toBe(false);
	});

	test("rejects when language_percentages field is missing entirely (pipeline error)", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "o/r" },
		]);
		expect(res.ok).toBe(false);
		expect(res.reason).toMatch(/pipeline error/);
	});

	test("rejects when language_percentages is null (pipeline error)", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "o/r", language_percentages: null },
		]);
		expect(res.ok).toBe(false);
	});

	test("rejects when language_percentages is a string (pipeline error)", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "o/r", language_percentages: "Python" },
		]);
		expect(res.ok).toBe(false);
	});

	test("rejects when language_percentages is an array (pipeline error)", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "o/r", language_percentages: ["Python"] },
		]);
		expect(res.ok).toBe(false);
	});

	// ── Valid inputs ────────────────────────────────────────────────────────────

	test("accepts an empty language map (empty repository — AudocTesting scenario)", () => {
		// GitHub's listLanguages API returns {} for repos with no commits.
		// This used to crash the whole batch — this test is the regression guard.
		const res = validatePlatformSyncRepositories([
			{ full_name: "Daniel-Sameh/AudocTesting", language_percentages: {} },
		]);
		expect(res).toEqual({ ok: true });
	});

	test("accepts a repo with language data", () => {
		const res = validatePlatformSyncRepositories([
			{
				repository_id: "1",
				full_name: "o/python-repo",
				language_percentages: { Python: 100 },
			},
		]);
		expect(res).toEqual({ ok: true });
	});

	test("accepts camelCase languagePercentages alias", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "o/r", languagePercentages: {} },
		]);
		expect(res).toEqual({ ok: true });
	});

	test("accepts a mixed batch (empty repo + repo with languages) — the exact production failure batch", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "Daniel-Sameh/AudocTesting", language_percentages: {} },
			{ full_name: "o/python-repo", language_percentages: { Python: 100 } },
		]);
		expect(res).toEqual({ ok: true });
	});

	test("rejects the batch if ANY repo has a missing field (pipeline error)", () => {
		const res = validatePlatformSyncRepositories([
			{ full_name: "o/python-repo", language_percentages: { Python: 100 } },
			{ full_name: "o/broken-repo" /* no field at all */ },
		]);
		expect(res.ok).toBe(false);
		expect(res.reason).toContain("o/broken-repo");
	});
});
