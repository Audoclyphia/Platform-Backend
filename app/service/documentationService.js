const {
	findDocumentationConfigByRepositoryId,
	upsertDocumentationConfig,
} = require("../models/DocumentationConfig");
const {
	listGeneratedDocumentsByRepository,
	findGeneratedDocumentById,
} = require("../models/GeneratedDocument");
const { getProjectRepositoryOrThrow } = require("./projectService");

const normalizePaginationValue = (value, fallback, min, max) => {
	const parsed = Number.parseInt(value, 10);
	if (!Number.isInteger(parsed)) {
		return fallback;
	}

	if (parsed < min) {
		return min;
	}

	if (parsed > max) {
		return max;
	}

	return parsed;
};

const getRepositoryConfig = async ({ projectId, repositoryId, userId }) => {
	await getProjectRepositoryOrThrow({
		projectId,
		userId,
		repositoryId,
	});

	return findDocumentationConfigByRepositoryId(repositoryId);
};

const replaceRepositoryConfig = async ({ projectId, repositoryId, userId, config }) => {
	await getProjectRepositoryOrThrow({
		projectId,
		userId,
		repositoryId,
	});

	return upsertDocumentationConfig({
		repositoryId,
		config,
	});
};

const getGeneratedDocuments = async ({
	projectId,
	repositoryId,
	userId,
	docType,
	limit,
	offset,
}) => {
	await getProjectRepositoryOrThrow({
		projectId,
		userId,
		repositoryId,
	});

	return listGeneratedDocumentsByRepository({
		repositoryId,
		docType,
		limit: normalizePaginationValue(limit, 20, 1, 100),
		offset: normalizePaginationValue(offset, 0, 0, 5000),
	});
};

const getGeneratedDocument = async ({ projectId, repositoryId, userId, documentId }) => {
	await getProjectRepositoryOrThrow({
		projectId,
		userId,
		repositoryId,
	});

	return findGeneratedDocumentById({
		repositoryId,
		documentId,
	});
};

module.exports = {
	getRepositoryConfig,
	replaceRepositoryConfig,
	getGeneratedDocuments,
	getGeneratedDocument,
};
