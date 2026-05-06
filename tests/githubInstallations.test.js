jest.mock("../app/models/GitHubInstallation");
jest.mock("../app/utils/jwt", () => ({
	verifyAccessToken: jest.fn(),
}));

const { listGitHubInstallationsByUserId } = require("../app/models/GitHubInstallation");
const { getUserGitHubInstallations } = require("../app/service/githubService");
const { listUserInstallationsHandler } = require("../app/controllers/githubController");
const { createMockResponse } = require("./helpers/mockResponse");

describe("GitHub Installations Service", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("getUserGitHubInstallations", () => {
		test("returns installations for valid user", async () => {
			const mockInstallations = [
				{
					id: "inst-1",
					user_id: "user-123",
					installation_id: 12345,
					account_login: "testuser",
					account_type: "User",
					suspended_at: null,
					created_at: new Date(),
					updated_at: new Date(),
				},
			];

			listGitHubInstallationsByUserId.mockResolvedValue(mockInstallations);

			const result = await getUserGitHubInstallations({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: false,
			});

			expect(result).toEqual(mockInstallations);
			expect(listGitHubInstallationsByUserId).toHaveBeenCalledWith({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: false,
			});
		});

		test("throws error for invalid user ID", async () => {
			await expect(
				getUserGitHubInstallations({
					userId: "invalid-uuid",
					includeSuspended: false,
				})
			).rejects.toThrow("Authenticated user is required");
		});

		test("throws error for missing user ID", async () => {
			await expect(
				getUserGitHubInstallations({
					userId: null,
					includeSuspended: false,
				})
			).rejects.toThrow("Authenticated user is required");
		});

		test("passes includeSuspended parameter correctly", async () => {
			listGitHubInstallationsByUserId.mockResolvedValue([]);

			await getUserGitHubInstallations({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: true,
			});

			expect(listGitHubInstallationsByUserId).toHaveBeenCalledWith({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: true,
			});
		});
	});
});

describe("GitHub Installations Controller", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("listUserInstallationsHandler", () => {
		test("returns installations for authenticated user", async () => {
			const mockInstallations = [
				{
					id: "inst-1",
					user_id: "user-123",
					installation_id: 12345,
					account_login: "testuser",
					account_type: "User",
					suspended_at: null,
					created_at: new Date(),
					updated_at: new Date(),
				},
			];

			listGitHubInstallationsByUserId.mockResolvedValue(mockInstallations);

			const req = {
				user: { sub: "550e8400-e29b-41d4-a716-446655440000" },
				query: {},
			};
			const res = createMockResponse();

			await listUserInstallationsHandler(req, res);

			expect(res.statusCode).toBe(200);
			expect(res.body.success).toBe(true);
			expect(res.body.message).toBe("GitHub installations fetched");
			expect(res.body.data.installations).toBeDefined();
		});

		test("handles include_suspended query parameter", async () => {
			listGitHubInstallationsByUserId.mockResolvedValue([]);

			const req = {
				user: { sub: "550e8400-e29b-41d4-a716-446655440000" },
				query: { include_suspended: "true" },
			};
			const res = createMockResponse();

			await listUserInstallationsHandler(req, res);

			expect(listGitHubInstallationsByUserId).toHaveBeenCalledWith({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: true,
			});
		});

		test("handles includeSuspended camelCase query parameter", async () => {
			listGitHubInstallationsByUserId.mockResolvedValue([]);

			const req = {
				user: { sub: "550e8400-e29b-41d4-a716-446655440000" },
				query: { includeSuspended: "true" },
			};
			const res = createMockResponse();

			await listUserInstallationsHandler(req, res);

			expect(listGitHubInstallationsByUserId).toHaveBeenCalledWith({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: true,
			});
		});

		test("defaults to excluding suspended installations", async () => {
			listGitHubInstallationsByUserId.mockResolvedValue([]);

			const req = {
				user: { sub: "550e8400-e29b-41d4-a716-446655440000" },
				query: {},
			};
			const res = createMockResponse();

			await listUserInstallationsHandler(req, res);

			expect(listGitHubInstallationsByUserId).toHaveBeenCalledWith({
				userId: "550e8400-e29b-41d4-a716-446655440000",
				includeSuspended: false,
			});
		});

		test("returns empty array when user has no installations", async () => {
			listGitHubInstallationsByUserId.mockResolvedValue([]);

			const req = {
				user: { sub: "550e8400-e29b-41d4-a716-446655440000" },
				query: {},
			};
			const res = createMockResponse();

			await listUserInstallationsHandler(req, res);

			expect(res.statusCode).toBe(200);
			expect(res.body.data.installations).toEqual([]);
		});
	});
});
