const { query } = require("../config/database");

const addProjectMember = async ({ projectId, userId, role, queryFn = query }) => {
	const result = await queryFn(
		`INSERT INTO project_members (project_id, user_id, role)
		 VALUES ($1, $2, $3)
		 ON CONFLICT (project_id, user_id)
		 DO UPDATE SET role = EXCLUDED.role
		 RETURNING id, project_id, user_id, role, added_at`,
		[projectId, userId, role]
	);

	return result.rows[0] || null;
};

const findProjectMember = async ({ projectId, userId }) => {
	const result = await query(
		`SELECT id, project_id, user_id, role, added_at
		 FROM project_members
		 WHERE project_id = $1 AND user_id = $2`,
		[projectId, userId]
	);

	return result.rows[0] || null;
};

const listProjectMembers = async (projectId) => {
	const result = await query(
		`SELECT
			pm.project_id,
			pm.user_id,
			pm.role,
			pm.added_at,
			u.display_name,
			u.avatar_url,
			u.email,
			'active' AS status
		FROM project_members pm
		INNER JOIN users u ON u.id = pm.user_id
		WHERE pm.project_id = $1
		ORDER BY pm.added_at ASC`,
		[projectId]
	);

	return result.rows;
};

const updateProjectMemberRole = async ({ projectId, userId, role }) => {
	const result = await query(
		`UPDATE project_members
		 SET role = $1
		 WHERE project_id = $2 AND user_id = $3
		 RETURNING id, project_id, user_id, role, added_at`,
		[role, projectId, userId]
	);

	return result.rows[0] || null;
};

const removeProjectMember = async ({ projectId, userId }) => {
	const result = await query(
		`DELETE FROM project_members
		 WHERE project_id = $1 AND user_id = $2
		 RETURNING id`,
		[projectId, userId]
	);

	return Boolean(result.rows[0]);
};

module.exports = {
	addProjectMember,
	findProjectMember,
	listProjectMembers,
	updateProjectMemberRole,
	removeProjectMember,
};
