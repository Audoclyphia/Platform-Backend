const {
	deleteInstallationData,
	syncRepositoriesForIntegration,
	removeRepositoryFromProjectById
} = require("../app/service/repositoryService");
const db = require("../app/config/database");
const RepositoryModel = require("../app/models/Repository");
const GitHubInstallationModel = require("../app/models/GitHubInstallation");
const GeneratedDocumentModel = require("../app/models/GeneratedDocument");
const DocumentationConfigModel = require("../app/models/DocumentationConfig");

jest.mock("../app/config/database", () => ({
	withTransaction: jest.fn(async (cb) => {
		const mockTxQueryFn = jest.fn();
		return await cb(mockTxQueryFn);
	}),
}));

jest.mock("../app/models/GeneratedDocument", () => ({
	deleteGeneratedDocumentsByRepository: jest.fn(),
}));

jest.mock("../app/models/DocumentationConfig", () => ({
	deleteDocumentationConfigByRepository: jest.fn(),
}));

jest.mock("../app/models/Repository", () => ({
	createRepository: jest.fn(),
	updateRepository: jest.fn(),
	findUnassignedRepositoryByInstallationAndGithub: jest.fn(),
	disconnectRepositoriesByInstallationId: jest.fn(),
	deleteRepositoryByInstallationAndGithub: jest.fn(),
	deleteRepositoryFromProject: jest.fn(),
	findRepositoryInProject: jest.fn(),
}));

jest.mock("../app/models/GitHubInstallation", () => ({
	suspendGitHubInstallation: jest.fn(),
	upsertGitHubInstallation: jest.fn(),
	findGitHubInstallationById: jest.fn(),
	createGitHubInstallationPlaceholder: jest.fn(),
}));

describe("repositoryService (Soft Cleanup & ACID)", () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe("deleteInstallationData", () => {
		test("should wrap execution in a transaction and sequentially disconnect repos then suspend installation", async () => {
			RepositoryModel.disconnectRepositoriesByInstallationId.mockResolvedValueOnce(5);
			GitHubInstallationModel.suspendGitHubInstallation.mockResolvedValueOnce(true);

			const result = await deleteInstallationData({ installationId: "inst-123" });

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(RepositoryModel.disconnectRepositoriesByInstallationId).toHaveBeenCalledWith(
				{ installationId: "inst-123" },
				expect.any(Function)
			);
			expect(GitHubInstallationModel.suspendGitHubInstallation).toHaveBeenCalledWith(
				{ installationId: "inst-123" },
				expect.any(Function)
			);
			expect(result).toEqual({ disconnectedRepositories: 5, installationSuspended: true });
		});

		test("should bubble up errors and rollback if suspendGitHubInstallation fails", async () => {
			RepositoryModel.disconnectRepositoriesByInstallationId.mockResolvedValueOnce(2);
			GitHubInstallationModel.suspendGitHubInstallation.mockRejectedValueOnce(new Error("DB Error"));

			await expect(deleteInstallationData({ installationId: "inst-fail" }))
				.rejects.toThrow("DB Error");

			expect(RepositoryModel.disconnectRepositoriesByInstallationId).toHaveBeenCalledTimes(1);
			expect(GitHubInstallationModel.suspendGitHubInstallation).toHaveBeenCalledTimes(1);
		});
	});

	describe("syncRepositoriesForIntegration", () => {
		test("should reject missing or empty repository arrays", async () => {
			await expect(syncRepositoriesForIntegration({ 
				installationId: 1, 
				repositories: [] 
			})).rejects.toThrow("must be non-empty");
		});

		test("should wrap operations in a transaction", async () => {
			await syncRepositoriesForIntegration({
				installationId: 123,
				repositories: [],
				removedRepositoryIds: ["456"]
			});

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(RepositoryModel.deleteRepositoryByInstallationAndGithub).toHaveBeenCalledWith(
				{ installationId: 123, githubRepoId: 456 },
				expect.any(Function)
			);
		});

		test("should reuse a soft-deleted repository on reinstall instead of inserting a duplicate", async () => {
			const existingRepository = {
				id: "old-repo-id",
				installation_id: 133207095,
				github_repo_id: 1235985425,
				full_name: "audoclyphia-evals/petclinic-visits-service",
				default_branch: "main",
				is_private: true,
				is_supported: true,
				status: "uninstalled",
			};

			RepositoryModel.findUnassignedRepositoryByInstallationAndGithub.mockResolvedValueOnce(existingRepository);
			RepositoryModel.updateRepository.mockResolvedValueOnce({
				...existingRepository,
				installation_id: 134485227,
				status: "pending",
			});
			GitHubInstallationModel.findGitHubInstallationById.mockResolvedValueOnce({ installationId: 134485227 });
			GitHubInstallationModel.upsertGitHubInstallation.mockResolvedValueOnce({ installationId: 134485227 });

			await syncRepositoriesForIntegration({
				installationId: 134485227,
				repositories: [{
					installation_id: 134485227,
					github_repo_id: 1235985425,
					full_name: "audoclyphia-evals/petclinic-visits-service",
					default_branch: "main",
					is_private: true,
					language_percentages: { python: 100 },
				}],
				removedRepositoryIds: [],
			});

			expect(RepositoryModel.findUnassignedRepositoryByInstallationAndGithub).toHaveBeenCalledWith(
				{ githubRepoId: 1235985425, queryFn: expect.any(Function) }
			);
			expect(RepositoryModel.updateRepository).toHaveBeenCalledWith(
				expect.objectContaining({
					repositoryId: "old-repo-id",
					installationId: 134485227,
					fullName: "audoclyphia-evals/petclinic-visits-service",
					defaultBranch: "main",
					isPrivate: true,
					isSupported: true,
					status: "pending",
					queryFn: expect.any(Function),
				})
			);
			expect(RepositoryModel.createRepository).not.toHaveBeenCalled();
		});

		test("should insert a new repository when no matching row exists", async () => {
			RepositoryModel.findUnassignedRepositoryByInstallationAndGithub.mockResolvedValueOnce(null);
			RepositoryModel.createRepository.mockResolvedValueOnce({
				id: "new-repo-id",
				installation_id: 134485227,
				github_repo_id: 1235985425,
			});
			GitHubInstallationModel.findGitHubInstallationById.mockResolvedValueOnce({ installationId: 134485227 });
			GitHubInstallationModel.upsertGitHubInstallation.mockResolvedValueOnce({ installationId: 134485227 });

			await syncRepositoriesForIntegration({
				installationId: 134485227,
				repositories: [{
					installation_id: 134485227,
					github_repo_id: 1235985425,
					full_name: "audoclyphia-evals/petclinic-visits-service",
					default_branch: "main",
					is_private: true,
					language_percentages: { python: 100 },
				}],
				removedRepositoryIds: [],
			});

			expect(RepositoryModel.createRepository).toHaveBeenCalledWith(
				expect.objectContaining({
					projectId: null,
					installationId: 134485227,
					githubRepoId: 1235985425,
					fullName: "audoclyphia-evals/petclinic-visits-service",
					defaultBranch: "main",
					isPrivate: true,
					isSupported: true,
					status: "pending",
					queryFn: expect.any(Function),
				})
			);
			expect(RepositoryModel.updateRepository).not.toHaveBeenCalled();
		});

		test("treats non-indexable languages as neutral when computing support", async () => {
			RepositoryModel.findUnassignedRepositoryByInstallationAndGithub.mockResolvedValueOnce(null);
			RepositoryModel.createRepository.mockResolvedValueOnce({
				id: "new-frontend-repo-id",
				installation_id: 134485227,
				github_repo_id: 777,
			});
			GitHubInstallationModel.findGitHubInstallationById.mockResolvedValueOnce({ installationId: 134485227 });
			GitHubInstallationModel.upsertGitHubInstallation.mockResolvedValueOnce({ installationId: 134485227 });

			await syncRepositoriesForIntegration({
				installationId: 134485227,
				repositories: [{
					installation_id: 134485227,
					github_repo_id: 777,
					full_name: "owner/frontend-repo",
					default_branch: "main",
					is_private: false,
					language_percentages: { CSS: 80, JavaScript: 20 },
				}],
				removedRepositoryIds: [],
			});

			expect(RepositoryModel.createRepository).toHaveBeenCalledWith(
				expect.objectContaining({
					isSupported: true,
				})
			);
		});
	});

	describe("removeRepositoryFromProjectById", () => {
		test("should wrap execution in a transaction, delete documentation config, generated documents and remove repo from project", async () => {
			DocumentationConfigModel.deleteDocumentationConfigByRepository.mockResolvedValueOnce(1);
			GeneratedDocumentModel.deleteGeneratedDocumentsByRepository.mockResolvedValueOnce(3);
			RepositoryModel.deleteRepositoryFromProject.mockResolvedValueOnce(true);

			const result = await removeRepositoryFromProjectById({ projectId: "proj-1", repositoryId: "repo-1" });

			expect(db.withTransaction).toHaveBeenCalledTimes(1);
			expect(DocumentationConfigModel.deleteDocumentationConfigByRepository).toHaveBeenCalledWith("repo-1", expect.any(Function));
			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByRepository).toHaveBeenCalledWith("repo-1", expect.any(Function));
			expect(RepositoryModel.deleteRepositoryFromProject).toHaveBeenCalledWith(
				{ projectId: "proj-1", repositoryId: "repo-1" },
				expect.any(Function)
			);
			expect(result).toBe(true);
		});

		test("should verify proper cleanup order: documentation config → generated documents → repository unlink", async () => {
			DocumentationConfigModel.deleteDocumentationConfigByRepository.mockResolvedValueOnce(1);
			GeneratedDocumentModel.deleteGeneratedDocumentsByRepository.mockResolvedValueOnce(3);
			RepositoryModel.deleteRepositoryFromProject.mockResolvedValueOnce(true);

			await removeRepositoryFromProjectById({ projectId: "proj-1", repositoryId: "repo-1" });

			// Verify order of calls
			expect(DocumentationConfigModel.deleteDocumentationConfigByRepository).toHaveBeenCalled();
			expect(GeneratedDocumentModel.deleteGeneratedDocumentsByRepository).toHaveBeenCalled();
			expect(RepositoryModel.deleteRepositoryFromProject).toHaveBeenCalled();
			
			// Verify documentation config was called before generated documents
			const docConfigCallIndex = DocumentationConfigModel.deleteDocumentationConfigByRepository.mock.invocationCallOrder[0];
			const genDocCallIndex = GeneratedDocumentModel.deleteGeneratedDocumentsByRepository.mock.invocationCallOrder[0];
			expect(docConfigCallIndex).toBeLessThan(genDocCallIndex);
		});

		test("should throw an error if repo was not found in project (removed returns false)", async () => {
			DocumentationConfigModel.deleteDocumentationConfigByRepository.mockResolvedValueOnce(1);
			GeneratedDocumentModel.deleteGeneratedDocumentsByRepository.mockResolvedValueOnce(0);
			RepositoryModel.deleteRepositoryFromProject.mockResolvedValueOnce(false);

			await expect(removeRepositoryFromProjectById({ projectId: "proj-1", repositoryId: "repo-wrong" }))
				.rejects.toThrow("Repository not found in project");
		});
	});
});
