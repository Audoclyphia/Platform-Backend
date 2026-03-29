const amqp = require("amqplib");
const logger = require("../utils/logger");
const {
	RABBITMQ_URL,
	MQ_INTEGRATION_QUEUE,
	MQ_DEAD_LETTER_QUEUE,
	MQ_PUBLISH_PERSISTENT,
	RABBITMQ_CONNECT_RETRIES,
	RABBITMQ_RETRY_DELAY_MS,
} = require("../config/constants");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class RabbitMQService {
	constructor() {
		this.connection = null;
		this.channel = null;
		this.connectionPromise = null;
		this.isClosing = false;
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
				this.channel = await this.connection.createChannel();

				await this.channel.assertQueue(MQ_INTEGRATION_QUEUE, { durable: true });
				await this.channel.assertQueue(MQ_DEAD_LETTER_QUEUE, { durable: true });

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
		};

		this.connection.once("error", (error) => {
			logger.error({ err: error }, "RabbitMQ connection error");
			resetState();
		});

		this.connection.once("close", () => {
			logger.warn("RabbitMQ connection closed");
			resetState();
		});

		this.channel.once("error", (error) => {
			logger.error({ err: error }, "RabbitMQ channel error");
			resetState();
		});

		this.channel.once("close", () => {
			logger.warn("RabbitMQ channel closed");
			resetState();
		});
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

	async publishIntegrationEvent(eventType, payload, options = {}) {
		if (!eventType || typeof eventType !== "string") {
			const error = new Error("eventType is required");
			error.statusCode = 400;
			throw error;
		}

		await this.connect();

		const {
			headers = {},
			correlationId,
			messageId,
			contentType = "application/json",
		} = options;

		const envelope = {
			event_type: eventType,
			occurred_at: new Date().toISOString(),
			source_service: "platform-backend",
			payload,
		};

		const publishOptions = {
			persistent: MQ_PUBLISH_PERSISTENT,
			headers: {
				"x-event-type": eventType,
				...headers,
			},
			contentType,
			timestamp: Date.now(),
			...(correlationId ? { correlationId } : {}),
			...(messageId ? { messageId } : {}),
		};

		const isQueued = this.channel.sendToQueue(
			MQ_INTEGRATION_QUEUE,
			this.#toBuffer(envelope),
			publishOptions
		);

		if (!isQueued) {
			const error = new Error("RabbitMQ backpressure: failed to enqueue integration event");
			error.statusCode = 503;
			throw error;
		}

		logger.info({ eventType, queue: MQ_INTEGRATION_QUEUE }, "Integration event published");
	}

	async publishProjectCreatedEvent(payload, options = {}) {
		return this.publishIntegrationEvent("project.created", payload, options);
	}

	async publishRepositoryAddedEvent(payload, options = {}) {
		return this.publishIntegrationEvent("repo.added", payload, options);
	}

	async close() {
		this.isClosing = true;
		try {
			if (this.channel) {
				await this.channel.close();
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
}

module.exports = new RabbitMQService();