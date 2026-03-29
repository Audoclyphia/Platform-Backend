const { query } = require("../config/database");

const REPOSITORY_COLUMNS =
	"id, project_id, installation_id, github_repo_id, full_name, default_branch, is_private, status, last_synced_at, created_at, updated_at";

const createRepository = async ({
	projectId,
	installationId,
	githubRepoId,
	fullName,
	defaultBranch,
	isPrivate,
	status,
	queryFn = query,
}) => {
	const result = await queryFn(
		`INSERT INTO repositories (
			project_id,
			installation_id,
			github_repo_id,
			full_name,
			default_branch,
			is_private,
			status
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7)
		RETURNING ${REPOSITORY_COLUMNS}`,
		[
			projectId || null,
			installationId,
			githubRepoId,
			fullName,
			defaultBranch || "main",
			isPrivate ?? true,
			status || "pending",
		]
	);

	return result.rows[0] || null;
};

const updateRepository = async ({
 	repositoryId,
	projectId,
	fullName,
	defaultBranch,
	isPrivate,
	status,
	lastSyncedAt,
	queryFn = query,
}) => {
	if (!repositoryId) {
		throw new Error("Repository ID is required for update");
	}

	const setClauses = [];
	const values = [];
	let paramIndex = 1;

	if (projectId !== undefined) {
		setClauses.push(`project_id = $${paramIndex}`);
		values.push(projectId);
		paramIndex += 1;
	}

	if (fullName !== undefined) {
		setClauses.push(`full_name = $${paramIndex}`);
		values.push(fullName);
		paramIndex += 1;
	}

	if (defaultBranch !== undefined) {
		setClauses.push(`default_branch = $${paramIndex}`);
		values.push(defaultBranch);
		paramIndex += 1;
	}

	if (isPrivate !== undefined) {
		setClauses.push(`is_private = $${paramIndex}`);
		values.push(isPrivate);
		paramIndex += 1;
	}

	if (status !== undefined) {
		setClauses.push(`status = $${paramIndex}`);
		values.push(status);
		paramIndex += 1;
	}

	if (lastSyncedAt !== undefined) {
		setClauses.push(`last_synced_at = $${paramIndex}`);
		values.push(lastSyncedAt);
		paramIndex += 1;
	}

	if (setClauses.length === 0) {
		return findRepositoryById(repositoryId, queryFn);
	}

	values.push(repositoryId);

	const result = await queryFn(
		`UPDATE repositories
		 SET ${setClauses.join(", ")}, updated_at = NOW()
		 WHERE id = $${paramIndex}
		 RETURNING ${REPOSITORY_COLUMNS}`,
		values
	);

	return result.rows[0] || null;
};

const listRepositoriesByProjectId = async (projectId, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE project_id = $1
		 ORDER BY created_at ASC`,
		[projectId]
	);

	return result.rows;
};

const findRepositoryById = async (repositoryId, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE id = $1`,
		[repositoryId]
	);

	return result.rows[0] || null;
};

const findRepositoryByIdForUser = async ({ repositoryId, userId }, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories r
		 INNER JOIN github_installations gi ON gi.installation_id = r.installation_id
		 WHERE r.id = $1
			AND gi.user_id = $2`,
		[repositoryId, userId]
	);

	return result.rows[0] || null;
};

const findUnassignedRepositoryByInstallationAndGithub = async ({
	installationId,
	githubRepoId,
	queryFn = query,
}) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE installation_id = $1
			AND github_repo_id = $2
			AND project_id IS NULL
		 ORDER BY updated_at DESC
		 LIMIT 1`,
		[installationId, githubRepoId]
	);

	return result.rows[0] || null;
};

const findUnassignedRepositoryByInstallationAndGithubForUser = async (
	{ installationId, githubRepoId, userId },
	queryFn = query
) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories r
		 INNER JOIN github_installations gi ON gi.installation_id = r.installation_id
		 WHERE r.installation_id = $1
			AND r.github_repo_id = $2
			AND r.project_id IS NULL
			AND gi.user_id = $3
		 ORDER BY r.updated_at DESC
		 LIMIT 1`,
		[installationId, githubRepoId, userId]
	);

	return result.rows[0] || null;
};

const listUnassignedRepositoriesByInstallationId = async (installationId, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE installation_id = $1
			AND project_id IS NULL
		 ORDER BY updated_at DESC`,
		[installationId]
	);

	return result.rows;
};

const listUnassignedRepositoriesByInstallationIdForUser = async (
	{ installationId, userId },
	queryFn = query
) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories r
		 INNER JOIN github_installations gi ON gi.installation_id = r.installation_id
		 WHERE r.installation_id = $1
			AND r.project_id IS NULL
			AND gi.user_id = $2
		 ORDER BY r.updated_at DESC`,
		[installationId, userId]
	);

	return result.rows;
};

const findRepositoryInProject = async ({ projectId, repositoryId }, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE id = $1
			AND project_id = $2`,
		[repositoryId, projectId]
	);

	return result.rows[0] || null;
};

const deleteRepositoryFromProject = async ({ projectId, repositoryId }, queryFn = query) => {
	const result = await queryFn(
		`UPDATE repositories
		 SET project_id = NULL,
			 status = 'pending',
			 updated_at = NOW()
		 WHERE id = $1
			AND project_id = $2
		 RETURNING id`,
		[repositoryId, projectId]
	);

	return Boolean(result.rows[0]);
};

module.exports = {
	createRepository,
	updateRepository,
	listRepositoriesByProjectId,
	findRepositoryById,
	findRepositoryByIdForUser,
	findUnassignedRepositoryByInstallationAndGithub,
	findUnassignedRepositoryByInstallationAndGithubForUser,
	listUnassignedRepositoriesByInstallationId,
	listUnassignedRepositoriesByInstallationIdForUser,
	findRepositoryInProject,
	deleteRepositoryFromProject,
};
