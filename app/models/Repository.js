const { query } = require("../config/database");

const REPOSITORY_COLUMNS =
	"repositories.id, repositories.project_id, repositories.installation_id, repositories.github_repo_id, repositories.full_name, repositories.default_branch, repositories.is_private, repositories.is_supported, repositories.is_main, repositories.status, repositories.last_synced_at, repositories.created_at, repositories.updated_at";

const createRepository = async ({
	projectId,
	installationId,
	githubRepoId,
	fullName,
	defaultBranch,
	isPrivate,
	isSupported,
	isMain,
	status,
	lastSyncedAt,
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
			is_supported,
			is_main,
			status,
			last_synced_at
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
		RETURNING ${REPOSITORY_COLUMNS}`,
		[
			projectId || null,
			installationId,
			githubRepoId,
			fullName,
			defaultBranch || "main",
			isPrivate ?? true,
			isSupported ?? false,
			isMain ?? false,
			status || "pending",
			lastSyncedAt || null,
		]
	);

	return result.rows[0] || null;
};

const updateRepository = async ({
 	repositoryId,
	installationId,
	projectId,
	fullName,
	defaultBranch,
	isPrivate,
	isSupported,
	isMain,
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

	if (installationId !== undefined) {
		setClauses.push(`installation_id = $${paramIndex}`);
		values.push(installationId);
		paramIndex += 1;
	}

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

	if (isSupported !== undefined) {
		setClauses.push(`is_supported = $${paramIndex}`);
		values.push(isSupported);
		paramIndex += 1;
	}

	if (isMain !== undefined) {
		setClauses.push(`is_main = $${paramIndex}`);
		values.push(isMain);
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

const findRepositoryByFullName = async (fullName, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE full_name = $1
		 ORDER BY updated_at DESC
		 LIMIT 1`,
		[fullName]
	);

	return result.rows[0] || null;
};

const findUnassignedRepositoriesByGithubRepoIdsForUser = async ({ githubRepoIds, userId }, queryFn = query) => {
	if (!githubRepoIds || githubRepoIds.length === 0) return [];
	
	const placeholders = githubRepoIds.map((_, i) => `$${i + 2}`).join(", ");
	
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 INNER JOIN github_installations gi ON gi.installation_id = repositories.installation_id
		 WHERE repositories.github_repo_id IN (${placeholders})
			AND repositories.project_id IS NULL
			AND gi.user_id = $1
			AND repositories.is_supported = TRUE`,
			
		[userId, ...githubRepoIds]
	);

	return result.rows;
};

const findRepositoryByIdForUser = async ({ repositoryId, userId }, queryFn = query) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 INNER JOIN github_installations gi ON gi.installation_id = repositories.installation_id
		 WHERE repositories.id = $1
			AND gi.user_id = $2`,
		[repositoryId, userId]
	);

	return result.rows[0] || null;
};

const findUnassignedRepositoryByInstallationAndGithub = async ({
	githubRepoId,
	queryFn = query,
}) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 WHERE github_repo_id = $1
			AND project_id IS NULL
		 ORDER BY updated_at DESC
		 LIMIT 1`,
		[githubRepoId]
	);

	return result.rows[0] || null;
};

const findUnassignedRepositoryByInstallationAndGithubForUser = async (
	{ installationId, githubRepoId, userId },
	queryFn = query
) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 INNER JOIN github_installations gi ON gi.installation_id = repositories.installation_id
		 WHERE repositories.installation_id = $1
			AND repositories.github_repo_id = $2
			AND repositories.project_id IS NULL
			AND gi.user_id = $3
		 ORDER BY repositories.updated_at DESC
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
		 FROM repositories
		 INNER JOIN github_installations gi ON gi.installation_id = repositories.installation_id
		 WHERE repositories.installation_id = $1
			AND repositories.project_id IS NULL
			AND gi.user_id = $2
		 ORDER BY repositories.updated_at DESC`,
		[installationId, userId]
	);

	return result.rows;
};

const listAllRepositoriesByInstallationIdForUser = async (
	{ installationId, userId },
	queryFn = query
) => {
	const result = await queryFn(
		`SELECT ${REPOSITORY_COLUMNS}
		 FROM repositories
		 INNER JOIN github_installations gi ON gi.installation_id = repositories.installation_id
		 WHERE repositories.installation_id = $1
			AND gi.user_id = $2
		 ORDER BY repositories.updated_at DESC`,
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

const deleteRepositoryByInstallationAndGithub = async ({ installationId, githubRepoId }, queryFn = query) => {
	const result = await queryFn(
		`DELETE FROM repositories
		 WHERE installation_id = $1
			AND github_repo_id = $2
		 RETURNING id`,
		[installationId, githubRepoId]
	);

	return Boolean(result.rows[0]);
};

const removeRepositoriesFromProject = async (projectId, queryFn = query, deleteDocumentationConfigFn = null) => {
	// First, get all repository IDs in this project
	const reposResult = await queryFn(
		`SELECT id FROM repositories WHERE project_id = $1`,
		[projectId]
	);

	// Delete documentation configs for each repository if function is provided
	if (deleteDocumentationConfigFn) {
		for (const repo of reposResult.rows) {
			await deleteDocumentationConfigFn(repo.id, queryFn);
		}
	}

	// Then unlink repositories from project
	await queryFn(
		`UPDATE repositories
		 SET project_id = NULL,
			 status = 'pending',
			 updated_at = NOW()
		 WHERE project_id = $1`,
		[projectId]
	);
};

/**
 * Hard-delete ALL repositories belonging to a given installation.
 * Used when the GitHub App is uninstalled from an account.
 *
 * @param {{ installationId: string }} params
 * @returns {Promise<number>} number of rows deleted
 */
const disconnectRepositoriesByInstallationId = async (
	{ installationId },
	queryFn = query
) => {
	const result = await queryFn(
		`UPDATE repositories
		 SET status = 'uninstalled',
		     updated_at = NOW()
		 WHERE installation_id = $1
		 RETURNING id`,
		[installationId]
	);

	return result.rowCount;
};

const deleteRepositoriesByInstallationId = async ({ installationId }, queryFn = query) => {
	const result = await queryFn(
		`DELETE FROM repositories
		 WHERE installation_id = $1
		 RETURNING id`,
		[installationId]
	);
	return result.rows.length;
};

module.exports = {
	createRepository,
	updateRepository,
	listRepositoriesByProjectId,
	findRepositoryById,
	findRepositoryByFullName,
	findRepositoryByIdForUser,
	findUnassignedRepositoriesByGithubRepoIdsForUser,
	findUnassignedRepositoryByInstallationAndGithub,
	findUnassignedRepositoryByInstallationAndGithubForUser,
	listUnassignedRepositoriesByInstallationId,
	listUnassignedRepositoriesByInstallationIdForUser,
	listAllRepositoriesByInstallationIdForUser,
	findRepositoryInProject,
	deleteRepositoryFromProject,
	deleteRepositoryByInstallationAndGithub,
	disconnectRepositoriesByInstallationId,
	REPOSITORY_COLUMNS,
	deleteRepositoriesByInstallationId,
	removeRepositoriesFromProject
};
