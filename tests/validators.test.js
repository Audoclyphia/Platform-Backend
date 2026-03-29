const {
	validateOAuthCodePayload,
	validateSignupPayload,
	validateRefreshPayload,
	validateProfileUpdatePayload,
	validateCreateProjectPayload,
	validateUpdateProjectPayload,
	validateAddRepositoryPayload,
	validateRepositorySyncPayload,
	validateDocumentationConfigPayload,
} = require("../app/utils/validators");

describe("validators", () => {
	test("validateOAuthCodePayload rejects invalid redirect URI", () => {
		const result = validateOAuthCodePayload({
			code: "abc123",
			redirectUri: "not-a-url",
		});

		expect(result.isValid).toBe(false);
		expect(result.errors).toContain("redirectUri must be a valid URL when provided");
	});

	test("validateOAuthCodePayload rejects excessively long code", () => {
		const result = validateOAuthCodePayload({
			code: "a".repeat(2049),
		});

		expect(result.isValid).toBe(false);
		expect(result.errors).toContain("code must be 2048 characters or fewer");
	});

	test("validateSignupPayload enforces password upper bound", () => {
		const result = validateSignupPayload({
			email: "user@example.com",
			password: "a".repeat(129),
		});

		expect(result.isValid).toBe(false);
		expect(result.errors).toContain("password is required and must be between 8 and 128 characters");
	});

	test("validateRefreshPayload accepts refresh_token alias", () => {
		const result = validateRefreshPayload({
			refresh_token: "some-refresh-token",
		});

		expect(result.isValid).toBe(true);
	});

	test("validateProfileUpdatePayload requires at least one field", () => {
		const result = validateProfileUpdatePayload({});

		expect(result.isValid).toBe(false);
		expect(result.errors).toContain("At least one of displayName or avatarUrl is required");
	});

	test("validateCreateProjectPayload validates repository object", () => {
		const result = validateCreateProjectPayload({
			name: "Platform API",
			repositories: [
				{
					installation_id: 123,
					github_repo_id: 456,
					full_name: "audoclyphia/platform-backend",
					default_branch: "main",
					is_private: true,
				},
			],
		});

		expect(result.isValid).toBe(true);
	});

	test("validateCreateProjectPayload accepts repository_id for pre-synced repo assignment", () => {
		const result = validateCreateProjectPayload({
			name: "Platform API",
			repositories: [{ repository_id: "550e8400-e29b-41d4-a716-446655440000" }],
		});

		expect(result.isValid).toBe(true);
	});

	test("validateUpdateProjectPayload rejects empty body", () => {
		const result = validateUpdateProjectPayload({});

		expect(result.isValid).toBe(false);
		expect(result.errors).toContain("At least one updatable field is required");
	});

	test("validateDocumentationConfigPayload accepts plain config object body", () => {
		const result = validateDocumentationConfigPayload({
			doc_types: ["README", "CHANGELOG"],
			output_format: "MARKDOWN",
		});

		expect(result.isValid).toBe(true);
	});

	test("validateAddRepositoryPayload rejects invalid status", () => {
		const result = validateAddRepositoryPayload({
			repository_id: "550e8400-e29b-41d4-a716-446655440000",
			status: "active",
		});

		expect(result.isValid).toBe(false);
		expect(result.errors).toContain(
			"repository.status must be one of pending, indexing, indexed, error, suspended"
		);
	});

	test("validateRepositorySyncPayload validates installation_id fallback", () => {
		const result = validateRepositorySyncPayload({
			installation_id: 123,
			repositories: [
				{
					github_repo_id: 99,
					full_name: "audoclyphia/platform-backend",
					default_branch: "main",
					is_private: true,
				},
			],
		});

		expect(result.isValid).toBe(true);
	});
});
