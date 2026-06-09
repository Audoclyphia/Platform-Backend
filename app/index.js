require("dotenv").config();

const http = require("http");
const app = require("./server");
const { PORT } = require("./config/constants");
const { validateRequiredEnv } = require("./config/oauth");
const { connectDatabase } = require("./config/database");
const logger = require("./utils/logger");
const { startPlatformSyncConsumer } = require("./consumers/platformSyncConsumer");
const { startBackendQueueConsumer } = require("./consumers/backendQueueConsumer");
const webSocketService = require("./service/webSocketService");

const start = async () => {
  try {
    validateRequiredEnv();
    await connectDatabase();

    const server = http.createServer(app);
    webSocketService.initialize(server);

    server.listen(PORT, () => {
      logger.info(`Platform backend running on port ${PORT}`);
    });

    // Start the RabbitMQ consumer for platform sync requests
    // This listens for PlatformSyncRequest messages from the GitHub Integration Service
    try {
      await startPlatformSyncConsumer();
      logger.info("Platform sync consumer started");
    } catch (error) {
      logger.warn(
        { err: error },
        "Failed to start platform sync consumer (non-fatal, but sync requests won't be processed)"
      );
    }

    // Start the backend queue consumer for repository state updates
    // This listens for RepositoryStateUpdate messages from the indexing pipeline
    // and multi-agent system (pending → indexing → generating → indexed)
    try {
      await startBackendQueueConsumer();
      logger.info("Backend queue consumer started");
    } catch (error) {
      logger.warn(
        { err: error },
        "Failed to start backend queue consumer (non-fatal, but repository state updates won't be processed)"
      );
    }
  } catch (error) {
    logger.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
};

start();