const logger = require("../utils/logger");
const { updateRepositoryStatus } = require("../service/repositoryService");
const {
	findRepositoryById,
	findRepositoryByFullName,
} = require("../models/Repository");
const mqService = require("../service/mqService");
const { MQ_AUDOC_BACKEND_QUEUE } = require("../config/constants");

/**
 * Handle incoming RepositoryStateUpdate messages published by:
 *   - Indexing Pipeline  →  INDEXING (processing started), GENERATING (forwarded to multi-agent)
 *   - Multi-Agent System →  INDEXED  (generation complete)
 *
 * @param {Object} payload  - Decoded RepositoryStateUpdate protobuf message
 * @param {string} payload.repo_id - Platform repository UUID
 * @param {string} payload.state   - New state string (e.g. "INDEXING")
 * @param {Object} context
 * @param {string} context.correlationId
 */
async function handleBackendQueueMessage(payload, context) {
	const { repo_id, state } = payload;
	const { correlationId } = context;

	logger.info(
		{ correlationId, repoId: repo_id, state },
		"[BackendQueue] Received RepositoryStateUpdate"
	);

	if (!repo_id) {
		const err = new Error("repo_id is required in RepositoryStateUpdate");
		err.statusCode = 400;
		throw err;
	}

	if (!state) {
		const err = new Error("state is required in RepositoryStateUpdate");
		err.statusCode = 400;
		throw err;
	}

	// Proto enums arrive as uppercase strings ("INDEXING", "GENERATING", "INDEXED").
	// The DB stores lowercase ("indexing", "generating", "indexed").
	const normalizedStatus = String(state).toLowerCase();

	// Idempotency check: if repository is already in the target state, skip the update
	// This handles duplicate messages from external services without errors
	const isValidUUID = (id) => {
		const uuidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
		return id && uuidRegex.test(String(id));
	};

	const existing = isValidUUID(repo_id)
		? await findRepositoryById(repo_id)
		: await findRepositoryByFullName(repo_id);

	if (existing && existing.status === normalizedStatus) {
		logger.info(
			{ correlationId, repoId: repo_id, state: normalizedStatus },
			"[BackendQueue] Repository already in target state - skipping (idempotent no-op)"
		);
		return existing;
	}

	const updated = await updateRepositoryStatus({
		repoId: repo_id,
		status: normalizedStatus,
	});

	logger.info(
		{ correlationId, repoId: repo_id, state: normalizedStatus, updatedAt: updated?.updated_at },
		"[BackendQueue] Repository status updated successfully"
	);

	return updated;
}

/**
 * Initialize and start the backend queue consumer.
 * Listens on audoc_backend for state update messages from the indexing
 * pipeline and multi-agent system.
 *
 * @param {Object} options
 * @returns {Promise<void>}
 */
async function startBackendQueueConsumer(options = {}) {
	const {
		queue = MQ_AUDOC_BACKEND_QUEUE,
		prefetch = 1,
	} = options;

	logger.info({ queue, prefetch }, "Starting BackendQueue consumer");

	try {
		await mqService.consumeBackendQueue(handleBackendQueueMessage, {
			queue,
			prefetch,
		});

		logger.info({ queue }, "BackendQueue consumer started successfully");
	} catch (error) {
		logger.error({ err: error, queue }, "Failed to start BackendQueue consumer");
		throw error;
	}
}

module.exports = {
	handleBackendQueueMessage,
	startBackendQueueConsumer,
};
