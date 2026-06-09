const amqp = require("amqplib");
const { randomUUID } = require("crypto");
const logger = require("../utils/logger");
const protoRoot = require("../protos/documentation_service.pb");
const {
	RABBITMQ_URL,
	MQ_INTEGRATION_QUEUE,
	MQ_INDEXING_QUEUE,
	MQ_PLATFORM_SYNC_QUEUE,
	MQ_AUDOC_BACKEND_QUEUE,
	MQ_DEAD_LETTER_QUEUE,
	MQ_PUBLISH_PERSISTENT,
	RABBITMQ_CONNECT_RETRIES,
	RABBITMQ_RETRY_DELAY_MS,
} = require("../config/constants");

const DocumentationProto = protoRoot.documentation || {};
const TaskWrapperMessage = DocumentationProto.TaskWrapper;
const TaskTypeEnum = DocumentationProto.TaskType || {};

const EVENT_TO_TASK_TYPE = {
	"project.created": TaskTypeEnum.INITIALIZE ?? 1,
	"repo.added": TaskTypeEnum.UPDATE ?? 2,
};

const normalizeRequiredString = (value) => {
	if (value === undefined || value === null) {
		return "";
	}

	return String(value);
};

const normalizeOptionalString = (value) =>
	value === undefined || value === null ? undefined : String(value);

const toProtoTimestamp = (date = new Date()) => {
	const milliseconds = date.getTime();
	return {
		seconds: Math.floor(milliseconds / 1000),
		nanos: (milliseconds % 1000) * 1000000,
	};
};

const toInitRepository = (repository = {}) => ({
	repository_id: normalizeRequiredString(repository.repository_id ?? repository.repositoryId),
	installation_id: normalizeRequiredString(
		repository.installation_id ?? repository.installationId
	),
	github_repo_id: normalizeRequiredString(repository.github_repo_id ?? repository.githubRepoId),
	full_name: normalizeRequiredString(repository.full_name ?? repository.fullName),
	default_branch: normalizeRequiredString(
		repository.default_branch ?? repository.defaultBranch ?? "main"
	),
	language_percentages: repository.language_percentages ?? repository.languagePercentages,
});

const buildProjectInitTaskWrapper = ({ eventType, payload, options = {} }) => {
	const now = new Date();
	const projectContext = payload.project && typeof payload.project === "object" ? payload.project : payload;
	const repositories =
		Array.isArray(payload.repositories) && payload.repositories.length > 0
			? payload.repositories
			: [payload];
	const projectId = normalizeRequiredString(
		projectContext.project_id ?? projectContext.projectId ?? projectContext.id
	);

	const metadata = {
		task_id: options.messageId || randomUUID(),
		correlation_id: options.correlationId || options.messageId || randomUUID(),
		task_type: EVENT_TO_TASK_TYPE[eventType] ?? (TaskTypeEnum.UNKNOWN_TASK ?? 0),
		source_service: "platform-backend",
		created_at: toProtoTimestamp(now),
		priority: eventType === "project.created" ? 8 : 6,
		labels: {
			event_type: eventType,
		},
	};

	const projectInitTask = {
		metadata,
		project_id: projectId,
		owner_id: normalizeRequiredString(projectContext.owner_id ?? projectContext.ownerId),
		repos: repositories.map(toInitRepository),
	};

	const projectName = normalizeOptionalString(projectContext.name);
	if (projectName) {
		projectInitTask.name = projectName;
	}

	return {
		project_id: projectId,
		project_init_task: projectInitTask,
		retry_count: 0,
		first_attempt_at: toProtoTimestamp(now),
	};
};

const buildDeleteTaskWrapper = ({ eventType, payload, options = {} }) => {
	const now = new Date();
	const projectId = normalizeRequiredString(
		payload.project_id ?? payload.projectId ?? payload.project?.project_id ?? payload.project?.projectId
	);
	const repoFullName = normalizeOptionalString(
		payload.repo_full_name ?? payload.repoFullName ?? payload.full_name ?? payload.fullName
	);
	const deleteProject = payload.delete_project === true || payload.deleteProject === true;

	const metadata = {
		task_id: options.messageId || randomUUID(),
		correlation_id: options.correlationId || options.messageId || randomUUID(),
		task_type: TaskTypeEnum.DELETE ?? 6,
		source_service: "platform-backend",
		created_at: toProtoTimestamp(now),
		priority: 7,
		labels: {
			event_type: eventType,
			...(projectId ? { project_id: projectId } : {}),
			...(repoFullName ? { repo_full_name: repoFullName } : {}),
		},
	};

	const deleteTask = {
		metadata,
		project_id: projectId,
	};

	if (repoFullName) {
		deleteTask.repo = { repo_id: repoFullName };
	} else if (deleteProject) {
		deleteTask.project = { delete_project: true };
	} else {
		const error = new Error("DeleteTask requires repo full name or delete_project flag");
		error.statusCode = 400;
		throw error;
	}

	return {
		project_id: projectId,
		delete_task: deleteTask,
		retry_count: 0,
		first_attempt_at: toProtoTimestamp(now),
	};
};

const encodeTaskWrapper = (taskWrapperPayload) => {
	if (!TaskWrapperMessage) {
		const error = new Error("TaskWrapper protobuf schema is not loaded");
		error.statusCode = 500;
		throw error;
	}

	const validationError = TaskWrapperMessage.verify(taskWrapperPayload);
	if (validationError) {
		const error = new Error(`Invalid TaskWrapper payload: ${validationError}`);
		error.statusCode = 400;
		throw error;
	}

	return TaskWrapperMessage.encode(TaskWrapperMessage.create(taskWrapperPayload)).finish();
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class RabbitMQService {
	constructor() {
		this.connection = null;
		this.channel = null;
		this.connectionPromise = null;
		this.isClosing = false;
		this.consumerTag = null;
	}

	async connect() {
		if (this.channel) {
			return this.channel;
		}

		if (this.connectionPromise) {
			return this.connectionPromise;
		}

		this.connectionPromise = this.#connectWithRetry();
		try {
			await this.connectionPromise;
			return this.channel;
		} catch (error) {
			this.connectionPromise = null;
			throw error;
		}
	}

	async #connectWithRetry() {
		let attemptsLeft = RABBITMQ_CONNECT_RETRIES;

		while (attemptsLeft > 0 && !this.isClosing) {
			try {
								this.connection = await amqp.connect(RABBITMQ_URL);
								// Create separate channels for consume and publish to avoid cross-role blocking
								this.consumeChannel = await this.connection.createChannel();
								try {
									this.publishChannel = await this.connection.createConfirmChannel();
								} catch (e) {
									this.publishChannel = await this.connection.createChannel();
								}

								await this.consumeChannel.assertQueue(MQ_INTEGRATION_QUEUE, { durable: true });
								await this.consumeChannel.assertQueue(MQ_INDEXING_QUEUE, { durable: true });
								await this.consumeChannel.assertQueue(MQ_AUDOC_BACKEND_QUEUE, { durable: true });
								await this.consumeChannel.assertQueue(MQ_DEAD_LETTER_QUEUE, { durable: true });

				this.#bindConnectionEvents();
				logger.info({ queue: MQ_INTEGRATION_QUEUE }, "RabbitMQ connected");
				return;
			} catch (error) {
				attemptsLeft -= 1;
				logger.error(
					{ err: error, attemptsLeft },
					"RabbitMQ connection attempt failed"
				);

				if (attemptsLeft <= 0) {
					throw error;
				}

				await wait(RABBITMQ_RETRY_DELAY_MS);
			}
		}
	}

	#bindConnectionEvents() {
		if (!this.connection || !this.channel) {
			return;
		}

		const resetState = () => {
			if (this.isClosing) {
				return;
			}

			this.connection = null;
			this.channel = null;
			this.connectionPromise = null;
			this.consumerTag = null;
		};

		this.connection.once("error", (error) => {
			logger.error({ err: error }, "RabbitMQ connection error");
			resetState();
		});

		this.connection.once("close", () => {
			logger.warn("RabbitMQ connection closed");
			resetState();
		});

		if (this.consumeChannel) {
			this.consumeChannel.once("error", (error) => {
				logger.error({ err: error }, "RabbitMQ consume channel error");
				resetState();
			});

			this.consumeChannel.once("close", () => {
				logger.warn("RabbitMQ consume channel closed");
				resetState();
			});
		}

		if (this.publishChannel) {
			this.publishChannel.once("error", (error) => {
				logger.error({ err: error }, "RabbitMQ publish channel error");
				// don't reset consumers on publisher failure
				this.publishChannel = null;
			});

			this.publishChannel.once("close", () => {
				logger.warn("RabbitMQ publish channel closed");
				this.publishChannel = null;
			});
		}
	}

	#toBuffer(payload) {
		if (Buffer.isBuffer(payload)) {
			return payload;
		}

		if (payload instanceof Uint8Array) {
			return Buffer.from(payload);
		}

		return Buffer.from(JSON.stringify(payload));
	}

	async publishTaskWrapper(eventType, taskWrapperPayload, options = {}) {
		if (!eventType || typeof eventType !== "string") {
			const error = new Error("eventType is required");
			error.statusCode = 400;
			throw error;
		}

		await this.connect();
		const encodedPayload = encodeTaskWrapper(taskWrapperPayload);

		const {
			headers = {},
			correlationId,
			messageId,
			queue = MQ_INTEGRATION_QUEUE,
			contentType = "application/x-protobuf",
		} = options;

		const publishOptions = {
			persistent: MQ_PUBLISH_PERSISTENT,
			headers: {
				"x-event-type": eventType,
				"x-message-type": "documentation.TaskWrapper",
				...headers,
			},
			contentType,
			contentEncoding: "binary",
			timestamp: Date.now(),
			...(correlationId ? { correlationId } : {}),
			...(messageId ? { messageId } : {}),
		};

		const isQueued = this.publishChannel.sendToQueue(
			queue,
			this.#toBuffer(encodedPayload),
			publishOptions
		);

		if (!isQueued) {
			const error = new Error("RabbitMQ backpressure: failed to enqueue integration event");
			error.statusCode = 503;
			throw error;
		}

		logger.info(
			{ eventType, queue, payloadBytes: encodedPayload.length },
			"Protobuf event published"
		);
	}

	async publishProjectCreatedEvent(payload, options = {}) {
		const taskWrapperPayload = buildProjectInitTaskWrapper({
			eventType: "project.created",
			payload,
			options,
		});

		return this.publishTaskWrapper("project.created", taskWrapperPayload, options);
	}

	async publishRepositoryAddedEvent(payload, options = {}) {
		const taskWrapperPayload = buildProjectInitTaskWrapper({
			eventType: "repo.added",
			payload,
			options,
		});

		return this.publishTaskWrapper("repo.added", taskWrapperPayload, options);
	}

	async publishRepositoryRemovedEvent(payload, options = {}) {
		const taskWrapperPayload = buildDeleteTaskWrapper({
			eventType: "repo.removed",
			payload,
			options,
		});

		return this.publishTaskWrapper("repo.removed", taskWrapperPayload, {
			...options,
			queue: MQ_INDEXING_QUEUE,
		});
	}

	async publishProjectDeletedEvent(payload, options = {}) {
		const taskWrapperPayload = buildDeleteTaskWrapper({
			eventType: "project.deleted",
			payload,
			options,
		});

		return this.publishTaskWrapper("project.deleted", taskWrapperPayload, {
			...options,
			queue: MQ_INDEXING_QUEUE,
		});
	}

	async close() {
		this.isClosing = true;
		try {
				if (this.consumeChannel) {
					await this.consumeChannel.close();
				}
				if (this.publishChannel) {
					try { await this.publishChannel.waitForConfirms?.(); } catch (e) { /* ignore */ }
					await this.publishChannel.close();
				}
			if (this.connection) {
				await this.connection.close();
			}
		} catch (error) {
			logger.error({ err: error }, "RabbitMQ shutdown error");
		} finally {
			this.connection = null;
			this.channel = null;
			this.connectionPromise = null;
			this.isClosing = false;
		}
	}

	/**
	 * Decode a protobuf message from a buffer
	 * @param {Buffer} buffer - Encoded protobuf message
	 * @param {string} messageType - Full message type path (e.g., "documentation.PlatformSyncRequest")
	 * @returns {Object} Decoded message
	 */
	decodeProtobufMessage(buffer, messageType) {
		const [packageName, ...typePath] = messageType.split(".");
		const root = protoRoot[packageName] || protoRoot;
		const MessageType = typePath.reduce((acc, part) => acc?.[part], root);

		if (!MessageType) {
			const error = new Error(`Message type ${messageType} not found in protobuf schema`);
			error.statusCode = 400;
			throw error;
		}

		try {
			const decodedMessage = MessageType.decode(buffer);
			return MessageType.toObject(decodedMessage, {
				enums: String,
				bytes: Buffer,
				defaults: true,
				arrays: true,
				objects: true,
				oneofs: true,
			});
		} catch (error) {
			const decodeError = new Error(`Failed to decode protobuf message: ${error.message}`);
			decodeError.statusCode = 400;
			throw decodeError;
		}
	}

	async consumeBackendQueue(handler, options = {}) {
		if (typeof handler !== "function") {
			throw new Error("handler must be a function");
		}

		await this.connect();

		const { prefetch = 1, queue = MQ_AUDOC_BACKEND_QUEUE } = options;

		// Assert the queue exists
		await this.consumeChannel.assertQueue(queue, { durable: true });

		// Set prefetch to ensure fair distribution
		await this.consumeChannel.prefetch(prefetch);

		logger.info({ queue }, "Starting Backend consumer");

		const { consumerTag } = await this.consumeChannel.consume(queue, async (message) => {
			if (!message) {
				logger.warn("Consumer cancelled or channel closed");
				return;
			}

			const correlationId = message.properties.correlationId || randomUUID();
			const deliveryTag = message.fields.deliveryTag;

			try {
				const messageType = message.properties.headers?.["x-message-type"] || "documentation.BackendRequest";
				const payload = this.decodeProtobufMessage(message.content, messageType);

				logger.info(
					{
						correlationId,
						installationId: payload.installation_id,
						repositoriesCount: payload.repositories?.length || 0,
					},
					"Processing BackendRequest"
				);

				// Call the handler with the decoded message
				await handler(payload, {
					correlationId,
					deliveryId: message.properties.deliveryId,
					headers: message.properties.headers,
				});

				// Acknowledge the message on success
				this.consumeChannel.ack(message);
				logger.debug({ correlationId }, "Message acknowledged");
			} catch (error) {
				logger.error(
					{ err: error, correlationId, deliveryTag },
					"Error processing BackendRequest"
				);

				// Retry only transient failures. Validation/business errors should not loop forever.
				const statusCode = Number(error?.statusCode);
				const isTransientStatus = Number.isInteger(statusCode) && statusCode >= 500;
				const shouldRequeue = !options.noRequeue && (error?.retryable === true || isTransientStatus);
				this.consumeChannel.nack(message, false, shouldRequeue);

				if (!shouldRequeue) {
					logger.warn(
						{ correlationId, error: error.message },
						"Message sent to dead letter queue"
					);
				}
			}
		});
		this.consumerTag = consumerTag;
	}

	/**
	 * Start consuming from the platform sync queue
	 * @param {Function} handler - Async function to handle PlatformSyncRequest messages
	 * @param {Object} options - Consumer options
	 */
	async consumePlatformSync(handler, options = {}) {
		if (typeof handler !== "function") {
			throw new Error("handler must be a function");
		}

		await this.connect();

		const { prefetch = 1, queue = MQ_PLATFORM_SYNC_QUEUE } = options;

		// Assert the queue exists
		await this.consumeChannel.assertQueue(queue, { durable: true });

		// Set prefetch to ensure fair distribution
		await this.consumeChannel.prefetch(prefetch);

		logger.info({ queue }, "Starting PlatformSyncRequest consumer");

		const { consumerTag } = await this.consumeChannel.consume(queue, async (message) => {
			if (!message) {
				logger.warn("Consumer cancelled or channel closed");
				return;
			}

			const correlationId = message.properties.correlationId || randomUUID();
			const deliveryTag = message.fields.deliveryTag;

			try {
				const messageType = message.properties.headers?.["x-message-type"] || "documentation.PlatformSyncRequest";
				const payload = this.decodeProtobufMessage(message.content, messageType);

				logger.info(
					{
						correlationId,
						installationId: payload.installation_id,
						repositoriesCount: payload.repositories?.length || 0,
					},
					"Processing PlatformSyncRequest"
				);

				// Call the handler with the decoded message
				await handler(payload, {
					correlationId,
					deliveryId: message.properties.deliveryId,
					headers: message.properties.headers,
				});

				// Acknowledge the message on success
				this.consumeChannel.ack(message);
				logger.debug({ correlationId }, "Message acknowledged");
			} catch (error) {
				logger.error(
					{ err: error, correlationId, deliveryTag },
					"Error processing PlatformSyncRequest"
				);

				// Retry only transient failures. Validation/business errors should not loop forever.
				const statusCode = Number(error?.statusCode);
				const isTransientStatus = Number.isInteger(statusCode) && statusCode >= 500;
				const shouldRequeue = !options.noRequeue && (error?.retryable === true || isTransientStatus);
				this.consumeChannel.nack(message, false, shouldRequeue);

				if (!shouldRequeue) {
					logger.warn(
						{ correlationId, error: error.message },
						"Message sent to dead letter queue"
					);
				}
			}
		});
		this.consumerTag = consumerTag;
	}

	/**
	 * Stop consuming from a queue
	 * @param {string} queue - Queue name (used for logging only)
	 */
	async stopConsuming(queue = MQ_PLATFORM_SYNC_QUEUE) {
		if (!this.consumeChannel || !this.consumerTag) {
			return;
		}

		const tag = this.consumerTag;
		try {
			await this.consumeChannel.cancel(tag);
			this.consumerTag = null;
			logger.info({ queue, consumerTag: tag }, "Stopped consuming from queue");
		} catch (error) {
			logger.error({ err: error, queue, consumerTag: tag }, "Error stopping consumer");
		}
	}
}

module.exports = new RabbitMQService();