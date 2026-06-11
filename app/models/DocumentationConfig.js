const { query } = require("../config/database");

const DOCUMENTATION_CONFIG_COLUMNS = "id, repository_id, config, created_at, updated_at";

const findDocumentationConfigByRepositoryId = async (repositoryId) => {
	const result = await query(
		`SELECT ${DOCUMENTATION_CONFIG_COLUMNS}
		 FROM documentation_configs
		 WHERE repository_id = $1`,
		[repositoryId]
	);

	return result.rows[0] || null;
};

const upsertDocumentationConfig = async ({ repositoryId, config }) => {
	const result = await query(
		`INSERT INTO documentation_configs (repository_id, config)
		 VALUES ($1, $2::jsonb)
		 ON CONFLICT (repository_id)
		 DO UPDATE SET config = EXCLUDED.config, updated_at = NOW()
		 RETURNING ${DOCUMENTATION_CONFIG_COLUMNS}`,
		[repositoryId, JSON.stringify(config)]
	);

	return result.rows[0] || null;
};

const deleteDocumentationConfigByRepository = async (repositoryId, queryFn = query) => {
	const result = await queryFn(
		`DELETE FROM documentation_configs
		 WHERE repository_id = $1
		 RETURNING id`,
		[repositoryId]
	);
	return result.rowCount;
};

module.exports = {
	findDocumentationConfigByRepositoryId,
	upsertDocumentationConfig,
	deleteDocumentationConfigByRepository,
};
