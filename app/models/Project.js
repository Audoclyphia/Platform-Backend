const { query } = require("../config/database");

const PROJECT_COLUMNS =
	"id, owner_id, name, description, is_public, public_url_slug, created_at, updated_at";

const PREFIXED_PROJECT_COLUMNS =
	"p.id, p.owner_id, p.name, p.description, p.is_public, p.public_url_slug, p.created_at, p.updated_at";

const createProject = async ({
	ownerId,
	name,
	description,
	isPublic,
	publicUrlSlug,
	queryFn = query,
}) => {
	const result = await queryFn(
		`INSERT INTO projects (owner_id, name, description, is_public, public_url_slug)
		 VALUES ($1, $2, $3, $4, $5)
		 RETURNING ${PROJECT_COLUMNS}`,
		[ownerId, name, description || null, isPublic ?? false, publicUrlSlug || null]
	);

	return result.rows[0] || null;
};

const findProjectById = async (projectId) => {
	const result = await query(
		`SELECT ${PROJECT_COLUMNS}
		 FROM projects
		 WHERE id = $1`,
		[projectId]
	);

	return result.rows[0] || null;
};

const findProjectAccess = async ({ projectId, userId }, queryFn = query) => {
	const result = await queryFn(
		`SELECT
			${PREFIXED_PROJECT_COLUMNS},
			CASE
				WHEN p.owner_id = $2 THEN 'owner'
				ELSE pm.role
			END AS role
		FROM projects p
		LEFT JOIN project_members pm
			ON pm.project_id = p.id
			AND pm.user_id = $2
		WHERE p.id = $1
			AND (p.owner_id = $2 OR pm.user_id IS NOT NULL)`,
		[projectId, userId]
	);

	return result.rows[0] || null;
};

const listProjectsForUser = async (userId) => {
	const result = await query(
		`SELECT DISTINCT ${PREFIXED_PROJECT_COLUMNS}
		 FROM projects p
		 LEFT JOIN project_members pm ON pm.project_id = p.id
		 WHERE p.owner_id = $1 OR pm.user_id = $1
		 ORDER BY p.updated_at DESC`,
		[userId]
	);

	return result.rows;
};

const updateProject = async ({ projectId, updates }) => {
	const setClauses = [];
	const values = [];
	let index = 1;

	if (updates.name !== undefined) {
		setClauses.push(`name = $${index}`);
		values.push(updates.name);
		index += 1;
	}

	if (updates.description !== undefined) {
		setClauses.push(`description = $${index}`);
		values.push(updates.description);
		index += 1;
	}

	if (updates.isPublic !== undefined) {
		setClauses.push(`is_public = $${index}`);
		values.push(updates.isPublic);
		index += 1;
	}

	if (updates.publicUrlSlug !== undefined) {
		setClauses.push(`public_url_slug = $${index}`);
		values.push(updates.publicUrlSlug);
		index += 1;
	}

	if (setClauses.length === 0) {
		return findProjectById(projectId);
	}

	values.push(projectId);

	const result = await query(
		`UPDATE projects
		 SET ${setClauses.join(", ")}, updated_at = NOW()
		 WHERE id = $${index}
		 RETURNING ${PROJECT_COLUMNS}`,
		values
	);

	return result.rows[0] || null;
};

const deleteProject = async (projectId) => {
	const result = await query(
		`DELETE FROM projects
		 WHERE id = $1
		 RETURNING id`,
		[projectId]
	);

	return Boolean(result.rows[0]);
};

module.exports = {
	createProject,
	findProjectById,
	findProjectAccess,
	listProjectsForUser,
	updateProject,
	deleteProject,
};
