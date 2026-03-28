const { validateOAuthCodePayload, validateSignupPayload } = require("../app/utils/validators");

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
});
