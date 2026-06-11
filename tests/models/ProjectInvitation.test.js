const {
	createProjectInvitation,
	findInvitationByToken,
	findProjectInvitationsByProject,
	deleteInvitationByEmailAndProject,
	deleteInvitation,
	deleteProjectInvitationsByProject,
} = require("../../app/models/ProjectInvitation");

describe("ProjectInvitation Model", () => {
	describe("deleteProjectInvitationsByProject", () => {
		test("should execute DELETE query to remove all invitations for a project", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 3 });
			const projectId = "proj-1";

			const result = await deleteProjectInvitationsByProject(projectId, mockQueryFn);

			expect(result).toBe(3);
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("DELETE FROM project_invitations"),
				[projectId]
			);
		});

		test("should return 0 when no invitations exist for project (graceful no-op)", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 0 });
			const projectId = "proj-nonexistent";

			const result = await deleteProjectInvitationsByProject(projectId, mockQueryFn);

			expect(result).toBe(0);
			expect(mockQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("DELETE FROM project_invitations"),
				[projectId]
			);
		});

		test("should support transaction queryFn parameter", async () => {
			const mockQueryFn = jest.fn().mockResolvedValue({ rowCount: 2 });
			const mockTxQueryFn = jest.fn().mockResolvedValue({ rowCount: 2 });
			const projectId = "proj-1";

			// Call with transaction query function
			await deleteProjectInvitationsByProject(projectId, mockTxQueryFn);

			expect(mockTxQueryFn).toHaveBeenCalledWith(
				expect.stringContaining("DELETE FROM project_invitations"),
				[projectId]
			);
			expect(mockQueryFn).not.toHaveBeenCalled();
		});
	});
});
