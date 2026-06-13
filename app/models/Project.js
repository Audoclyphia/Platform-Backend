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
	const isValidUUID = (id) => {
		const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
		return id && uuidRegex.test(String(id));
	};

	if (!isValidUUID(projectId)) {
		return null;
	}

	const result = await query(
		`SELECT ${PROJECT_COLUMNS}
		 FROM projects
		 WHERE id = $1`,
		[projectId]
	);

	return result.rows[0] || null;
};

const findProjectAccess = async ({ projectId, userId }, queryFn = query) => {
	const isValidUUID = (id) => {
		const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
		return id && uuidRegex.test(String(id));
	};

	if (!isValidUUID(projectId)) {
		return null;
	}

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
		`SELECT
			p.id,
			p.owner_id,
			p.name,
			p.description,
			p.is_public,
			p.public_url_slug,
			p.created_at,
			p.updated_at,
			COALESCE(rs.repo_count, 0)::int           AS repo_count,
			COALESCE(rs.indexed_count, 0)::int        AS indexed_count,
			COALESCE(rs.pending_count, 0)::int        AS pending_count,
			COALESCE(rs.indexing_count, 0)::int       AS indexing_count,
			COALESCE(rs.error_count, 0)::int          AS error_count,
			COALESCE(rs.suspended_count, 0)::int      AS suspended_count
		 FROM projects p
		 LEFT JOIN project_members pm
		   ON pm.project_id = p.id
		  AND pm.user_id = $1
		 LEFT JOIN (
		   SELECT
		     r.project_id,
		     COUNT(*)                                                          AS repo_count,
		     COUNT(*) FILTER (WHERE r.status = 'indexed')                     AS indexed_count,
		     COUNT(*) FILTER (WHERE r.status = 'pending')                     AS pending_count,
		     COUNT(*) FILTER (WHERE r.status = 'indexing')                    AS indexing_count,
		     COUNT(*) FILTER (WHERE r.status = 'error')                       AS error_count,
		     COUNT(*) FILTER (WHERE r.status = 'suspended')                   AS suspended_count
		   FROM repositories r
		   WHERE r.project_id IS NOT NULL
		   GROUP BY r.project_id
		 ) rs ON rs.project_id = p.id
		 WHERE p.owner_id = $1 OR pm.user_id = $1
		 GROUP BY
		   p.id, p.owner_id, p.name, p.description,
		   p.is_public, p.public_url_slug, p.created_at, p.updated_at,
		   rs.repo_count, rs.indexed_count, rs.pending_count,
		   rs.indexing_count, rs.error_count, rs.suspended_count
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

const deleteProject = async (projectId, queryFn = query) => {
	const result = await queryFn(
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
