const logger = require("../utils/logger");
const { syncRepositoriesForIntegration, deleteInstallationData } = require("../service/repositoryService");
const mqService = require("../service/mqService");
const { MQ_PLATFORM_SYNC_QUEUE } = require("../config/constants");
const {
	validatePlatformSyncRepositories,
} = require("../middleware/languageValidationMiddleware");

/**
 * Handle incoming PlatformSyncRequest messages from GitHub Integration Service
 * This consumer processes repository sync requests when a GitHub installation
 * receives new repositories or when repositories are updated.
 *
 * @param {Object} payload - Decoded PlatformSyncRequest message
 * @param {string} payload.installation_id - GitHub installation ID
 * @param {string} payload.delivery_id - GitHub delivery ID for tracking
 * @param {string} payload.user_id - User ID for audit trail
 * @param {Array} payload.repositories - Array of InitRepository objects
 * @param {Object} context - Message context metadata
 * @param {string} context.correlationId - Correlation ID for tracing
 * @param {string} context.deliveryId - GitHub delivery ID
 * @param {Object} context.headers - Message headers
 */
async function handlePlatformSync(payload, context) {
	const { installation_id, delivery_id, user_id, repositories, removed_repository_ids, installation_deleted } = payload;
	const { correlationId } = context;

	logger.info(
		{
			correlationId,
			installationId: installation_id,
			deliveryId: delivery_id,
			userId: user_id,
			repositoriesCount: repositories?.length || 0,
			removedCount: removed_repository_ids?.length || 0,
			sampleLanguages: repositories?.[0]?.language_percentages || repositories?.[0]?.languagePercentages,
		},
		"Handling PlatformSyncRequest from GitHub Integration Service"
	);

	try {
		// Validate required fields
		if (!installation_id) {
			const validationError = new Error(
				"installation_id is required in PlatformSyncRequest"
			);
			validationError.statusCode = 400;
			throw validationError;
		}

		// ── Fast path: full installation deletion ──────────────────────────────
		if (installation_deleted) {
			logger.info(
				{ correlationId, installationId: installation_id },
				"[PlatformSync] Received installation_deleted=true — suspending installation data"
			);

			const result = await deleteInstallationData({ installationId: installation_id });

			logger.info(
				{ correlationId, installationId: installation_id, ...result },
				"[PlatformSync] Installation data suspended successfully"
			);

			// Acknowledge the deletion to keep tracking consistent
			try {
				await publishSyncAcknowledgment(
					{
						installation_id,
						delivery_id,
						status: "SUCCESS",
						synced_repositories: [],
						message: "Installation deleted successfully",
					},
					{ correlationId }
				);
			} catch (ackError) {
				logger.warn(
					{ correlationId, err: ackError },
					"Failed to publish sync acknowledgment for installation deletion"
				);
			}

			return result;
		}

		if ((!Array.isArray(repositories) || repositories.length === 0) && (!Array.isArray(removed_repository_ids) || removed_repository_ids.length === 0)) {
			const validationError = new Error("repositories or removed_repository_ids array must be non-empty");
			validationError.statusCode = 400;
			throw validationError;
		}

		if (repositories && repositories.length > 0) {
			const langCheck = validatePlatformSyncRepositories(repositories);
			if (!langCheck.ok) {
				const validationError = new Error(langCheck.reason);
				validationError.statusCode = 400;
				throw validationError;
			}
		}

		// Process repositories through the existing service
		const results = await syncRepositoriesForIntegration({
			installationId: installation_id,
			userId: user_id,
			repositories: (repositories || []).map((repo) => ({
				repository_id: repo.repository_id,
				installation_id: repo.installation_id,
				github_repo_id: repo.github_repo_id,
				full_name: repo.full_name,
				default_branch: repo.default_branch,
				language_percentages: repo.language_percentages || repo.languagePercentages,
			})),
			removedRepositoryIds: removed_repository_ids || [],
		});

		logger.info(
			{
				correlationId,
				installationId: installation_id,
				syncedCount: results.length,
			},
			"Successfully synced repositories from GitHub Integration Service"
		);

		// Optional: Publish success response back to integration service
		// This helps the integration service track sync completion
		try {
			await publishSyncAcknowledgment(
				{
					installation_id,
					delivery_id,
					status: "SUCCESS",
					synced_repositories: results.map((r) => ({
						repository_id: r.id,
						github_repo_id: r.github_repo_id,
						full_name: r.full_name,
					})),
				},
				{
					correlationId,
				}
			);
		} catch (ackError) {
			logger.warn(
				{ correlationId, err: ackError },
				"Failed to publish sync acknowledgment (non-fatal)"
			);
		}

		return results;
	} catch (error) {
		logger.error(
			{
				correlationId,
				installationId: installation_id,
				err: error,
			},
			"Error handling PlatformSyncRequest"
		);

		// Try to send error response to integration service
		try {
			await publishSyncAcknowledgment(
				{
					installation_id,
					delivery_id,
					status: "FAILED",
					error_message: error.message,
				},
				{
					correlationId,
				}
			);
		} catch (ackError) {
			logger.warn(
				{ correlationId, err: ackError },
				"Failed to publish sync error acknowledgment"
			);
		}

		// Re-throw so the consumer knows this message failed
		throw error;
	}
}

/**
 * Publish a sync acknowledgment back to the GitHub Integration Service
 * This allows bidirectional communication for debugging and tracking
 *
 * @param {Object} ackPayload - Acknowledgment data
 * @param {Object} options - Publish options
 */
async function publishSyncAcknowledgment(ackPayload, options = {}) {
	const responseQueue = "github-integration.sync.ack";

	// Ensure the channel is connected and the queue exists before publishing
	await mqService.connect();
	await mqService.publishChannel.assertQueue(responseQueue, { durable: true });

	// Create a simple JSON response (not protobuf for simplicity)
	const messageBuffer = Buffer.from(JSON.stringify(ackPayload));

	const isQueued = mqService.publishChannel.sendToQueue(
		responseQueue,
		messageBuffer,
		{
			persistent: true,
			headers: {
				"x-message-type": "sync.acknowledgment",
				"x-service": "platform-backend",
			},
			contentType: "application/json",
			timestamp: Date.now(),
			...(options.correlationId ? { correlationId: options.correlationId } : {}),
		}
	);

	if (!isQueued) {
		const error = new Error("RabbitMQ backpressure: failed to enqueue sync acknowledgment");
		error.statusCode = 503;
		throw error;
	}

	logger.debug(
		{
			queue: responseQueue,
			installationId: ackPayload.installation_id,
		},
		"Sync acknowledgment published"
	);
}

/**
 * Initialize and start the PlatformSync consumer
 * This should be called during application startup
 *
 * @param {Object} options - Consumer options
 * @returns {Promise<void>}
 */
async function startPlatformSyncConsumer(options = {}) {
	const {
		queue = MQ_PLATFORM_SYNC_QUEUE,
		prefetch = 1,
	} = options;

	logger.info(
		{ queue, prefetch },
		"Starting PlatformSync consumer"
	);

	try {
		await mqService.consumePlatformSync(handlePlatformSync, {
			queue,
			prefetch,
		});

		logger.info(
			{ queue },
			"PlatformSync consumer started successfully"
		);
	} catch (error) {
		logger.error(
			{ err: error, queue },
			"Failed to start PlatformSync consumer"
		);
		throw error;
	}
}

module.exports = {
	handlePlatformSync,
	startPlatformSyncConsumer,
	publishSyncAcknowledgment,
};
