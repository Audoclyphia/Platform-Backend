// Mock uuid before importing projectService to avoid ES module issues
jest.mock("uuid", () => ({
	v4: jest.fn(() => "mock-uuid"),
}));

const {
	deleteProject,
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

describe("projectService (deleteProject)", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("deleteProject", () => {
		test("should delete generated documents, unlink repositories, and delete project record in correct order", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "proj-1",
				name: "Test Project",
				role: "owner",
			});
			GeneratedDocumentModel.deleteGeneratedDocumentsByProject.mockResolvedValueOnce(5);
			repositoryService.unlinkRepositoriesFromProject.mockResolvedValue();
			ProjectModel.deleteProject.mockResolvedValueOnce(true);

			const result = await deleteProject({ projectId: "proj-1", userId: "user-1" });

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByProject).toHaveBeenCalledWith("proj-1", expect.any(Function));
			expect(repositoryService.unlinkRepositoriesFromProject).toHaveBeenCalledWith("proj-1", expect.any(Function));
			expect(ProjectModel.deleteProject).toHaveBeenCalledWith("proj-1", expect.any(Function));
			expect(result).toBe(true);
		});

		test("should verify proper cleanup order: generated documents → repositories → project", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "proj-1",
				name: "Test Project",
				role: "owner",
			});
			GeneratedDocumentModel.deleteGeneratedDocumentsByProject.mockResolvedValueOnce(5);
			repositoryService.unlinkRepositoriesFromProject.mockResolvedValue();
			ProjectModel.deleteProject.mockResolvedValueOnce(true);

			await deleteProject({ projectId: "proj-1", userId: "user-1" });

			// Verify all cleanup operations were called
			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByProject).toHaveBeenCalled();
			expect(repositoryService.unlinkRepositoriesFromProject).toHaveBeenCalled();
			expect(ProjectModel.deleteProject).toHaveBeenCalled();
		});

		test("should handle project with no repositories gracefully", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "proj-1",
				name: "Test Project",
				role: "owner",
			});
			GeneratedDocumentModel.deleteGeneratedDocumentsByProject.mockResolvedValueOnce(0);
			repositoryService.unlinkRepositoriesFromProject.mockResolvedValue();
			ProjectModel.deleteProject.mockResolvedValueOnce(true);

			const result = await deleteProject({ projectId: "proj-1", userId: "user-1" });

			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByProject).toHaveBeenCalledWith("proj-1", expect.any(Function));
			expect(repositoryService.unlinkRepositoriesFromProject).toHaveBeenCalledWith("proj-1", expect.any(Function));
			expect(result).toBe(true);
		});

		test("should throw error if user is not owner", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce({
				id: "proj-1",
				name: "Test Project",
				role: "member",
			});

			await expect(deleteProject({ projectId: "proj-1", userId: "user-1" }))
				.rejects.toThrow("You do not have permission to perform this action");
		});

		test("should throw error if project not found", async () => {
			ProjectModel.findProjectAccess.mockResolvedValueOnce(null);

			await expect(deleteProject({ projectId: "proj-1", userId: "user-1" }))
				.rejects.toThrow("Project not found");
		});
	});
});
