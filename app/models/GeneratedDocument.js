const { query } = require("../config/database");

const GENERATED_DOCUMENT_COLUMNS =
	"id, repository_id, doc_type, output_format, file_path, commit_sha, content_hash, storage_url, generation_started_at, generation_completed_at, generated_at";

const listGeneratedDocumentsByRepository = async ({
	repositoryId,
	docType,
	limit,
	offset,
}) => {
	const params = [repositoryId];
	const whereParts = ["repository_id = $1"];
	let currentIndex = 2;

	if (docType) {
		whereParts.push(`doc_type = $${currentIndex}`);
		params.push(docType);
		currentIndex += 1;
	}

	params.push(limit, offset);

	const result = await query(
		`SELECT ${GENERATED_DOCUMENT_COLUMNS}
		 FROM generated_documents
		 WHERE ${whereParts.join(" AND ")}
		 ORDER BY generated_at DESC
		 LIMIT $${currentIndex}
		 OFFSET $${currentIndex + 1}`,
		params
	);

	return result.rows;
};

const findGeneratedDocumentById = async ({ repositoryId, documentId }) => {
	const result = await query(
		`SELECT ${GENERATED_DOCUMENT_COLUMNS}
		 FROM generated_documents
		 WHERE repository_id = $1
			AND id = $2`,
		[repositoryId, documentId]
	);

	return result.rows[0] || null;
};

module.exports = {
	listGeneratedDocumentsByRepository,
	findGeneratedDocumentById,
};
