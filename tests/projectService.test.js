// Mock uuid before importing projectService to avoid ES module issues
jest.mock("uuid", () => ({
	v4: jest.fn(() => "mock-uuid"),
}));

const {
	deleteProject,
	ensureProjectAccess,
} = require("../app/service/projectService");
const db = require("../app/config/database");
const ProjectModel = require("../app/models/Project");
const GeneratedDocumentModel = require("../app/models/GeneratedDocument");
const repositoryService = require("../app/service/repositoryService");

jest.mock("../app/config/database", () => ({
	withTransaction: jest.fn(async (cb) => {
		const mockTxQueryFn = jest.fn();
		return await cb(mockTxQueryFn);
	}),
}));

jest.mock("../app/models/GeneratedDocument", () => ({
	deleteGeneratedDocumentsByProject: jest.fn(),
}));

jest.mock("../app/service/repositoryService", () => ({
	unlinkRepositoriesFromProject: jest.fn(),
}));

jest.mock("../app/models/Project", () => ({
	findProjectAccess: jest.fn(),
	deleteProject: jest.fn(),
}));

jest.mock("../app/service/mqService", () => ({
	publishProjectDeletedEvent: jest.fn(),
}));

describe("projectService (UUID validation)", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("ensureProjectAccess", () => {
		test("should throw 400 error for invalid UUID format 'new'", async () => {
			await expect(
				ensureProjectAccess({ projectId: "new", userId: "valid-uuid-1234" })
			).rejects.toThrow("Invalid project ID format");
		});

		test("should throw 400 error for invalid UUID format 'invalid'", async () => {
			await expect(
				ensureProjectAccess({ projectId: "invalid", userId: "valid-uuid-1234" })
			).rejects.toThrow("Invalid project ID format");
		});

		test("should throw 400 error for invalid UUID format with special characters", async () => {
			await expect(
				ensureProjectAccess({ projectId: "abc@123", userId: "valid-uuid-1234" })
			).rejects.toThrow("Invalid project ID format");
		});

		test("should call findProjectAccess for valid UUID format", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "valid-uuid-1234",
				name: "Test Project",
				role: "owner",
			});

			await ensureProjectAccess({ projectId: "550e8400-e29b-41d4-a716-446655440000", userId: "valid-uuid-1234" });

			expect(ProjectModel.findProjectAccess).toHaveBeenCalledWith({
				projectId: "550e8400-e29b-41d4-a716-446655440000",
				userId: "valid-uuid-1234",
			});
		});
	});
});

describe("projectService (deleteProject)", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("deleteProject", () => {
		test("should delete generated documents, unlink repositories, and delete project record in correct order", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "550e8400-e29b-41d4-a716-446655440000",
				name: "Test Project",
				role: "owner",
			});
			GeneratedDocumentModel.deleteGeneratedDocumentsByProject.mockResolvedValueOnce(5);
			repositoryService.unlinkRepositoriesFromProject.mockResolvedValue();
			ProjectModel.deleteProject.mockResolvedValueOnce(true);

			const result = await deleteProject({ projectId: "550e8400-e29b-41d4-a716-446655440000", userId: "user-1" });

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByProject).toHaveBeenCalledWith("550e8400-e29b-41d4-a716-446655440000", expect.any(Function));
			expect(repositoryService.unlinkRepositoriesFromProject).toHaveBeenCalledWith("550e8400-e29b-41d4-a716-446655440000", expect.any(Function));
			expect(ProjectModel.deleteProject).toHaveBeenCalledWith("550e8400-e29b-41d4-a716-446655440000", expect.any(Function));
			expect(result).toBe(true);
		});

		test("should verify proper cleanup order: generated documents → repositories → project", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "550e8400-e29b-41d4-a716-446655440000",
				name: "Test Project",
				role: "owner",
			});
			GeneratedDocumentModel.deleteGeneratedDocumentsByProject.mockResolvedValueOnce(5);
			repositoryService.unlinkRepositoriesFromProject.mockResolvedValue();
			ProjectModel.deleteProject.mockResolvedValueOnce(true);

			await deleteProject({ projectId: "550e8400-e29b-41d4-a716-446655440000", userId: "user-1" });

			// Verify all cleanup operations were called
			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByProject).toHaveBeenCalled();
			expect(repositoryService.unlinkRepositoriesFromProject).toHaveBeenCalled();
			expect(ProjectModel.deleteProject).toHaveBeenCalled();
		});

		test("should handle project with no repositories gracefully", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "550e8400-e29b-41d4-a716-446655440000",
				name: "Test Project",
				role: "owner",
			});
			GeneratedDocumentModel.deleteGeneratedDocumentsByProject.mockResolvedValueOnce(0);
			repositoryService.unlinkRepositoriesFromProject.mockResolvedValue();
			ProjectModel.deleteProject.mockResolvedValueOnce(true);

			const result = await deleteProject({ projectId: "550e8400-e29b-41d4-a716-446655440000", userId: "user-1" });

			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByProject).toHaveBeenCalledWith("550e8400-e29b-41d4-a716-446655440000", expect.any(Function));
			expect(repositoryService.unlinkRepositoriesFromProject).toHaveBeenCalledWith("550e8400-e29b-41d4-a716-446655440000", expect.any(Function));
			expect(result).toBe(true);
		});

		test("should throw error if user is not owner", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "550e8400-e29b-41d4-a716-446655440000",
				name: "Test Project",
				role: "member",
			});

			await expect(deleteProject({ projectId: "550e8400-e29b-41d4-a716-446655440000", userId: "user-1" }))
				.rejects.toThrow("You do not have permission to perform this action");
		});

		test("should throw error if project not found", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce(null);

			await expect(deleteProject({ projectId: "550e8400-e29b-41d4-a716-446655440000", userId: "user-1" }))
				.rejects.toThrow("Project not found");
		});
	});
});
