const asyncHandler = require("../utils/asyncHandler");
const { successResponse } = require("../utils/responseFormatter");
const {
	getRepositoryConfig,
	replaceRepositoryConfig,
	getGeneratedDocuments,
	getGeneratedDocument,
} = require("../service/documentationService");

const createHttpError = (message, statusCode) => {
	const error = new Error(message);
	error.statusCode = statusCode;
	return error;
};

const getRepositoryConfigHandler = asyncHandler(async (req, res) => {
	const config = await getRepositoryConfig({
		projectId: req.params.projectId,
		repositoryId: req.params.repoId,
		userId: req.user.sub,
	});

	if (!config) {
		return successResponse(res, null, "Documentation config not found");
	}

	return successResponse(res, config, "Documentation config fetched");
});

const replaceRepositoryConfigHandler = asyncHandler(async (req, res) => {
	const configPayload = req.body.config ?? req.body;
	const config = await replaceRepositoryConfig({
		projectId: req.params.projectId,
		repositoryId: req.params.repoId,
		userId: req.user.sub,
		config: configPayload,
	});

	return successResponse(res, config, "Documentation config updated");
});

const listGeneratedDocumentsHandler = asyncHandler(async (req, res) => {
	const documents = await getGeneratedDocuments({
		projectId: req.params.projectId,
		repositoryId: req.params.repoId,
		userId: req.user.sub,
		docType: req.query.doc_type,
		limit: req.query.limit,
		offset: req.query.offset,
	});

	return successResponse(res, documents, "Generated documents fetched");
});

const getGeneratedDocumentHandler = asyncHandler(async (req, res) => {
	const document = await getGeneratedDocument({
		projectId: req.params.projectId,
		repositoryId: req.params.repoId,
		userId: req.user.sub,
		documentId: req.params.documentId,
	});

	if (!document) {
		throw createHttpError("Generated document not found", 404);
	}

	return successResponse(res, document, "Generated document fetched");
});

module.exports = {
	getRepositoryConfigHandler,
	replaceRepositoryConfigHandler,
	listGeneratedDocumentsHandler,
	getGeneratedDocumentHandler,
};
