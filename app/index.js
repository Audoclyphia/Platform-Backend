require("dotenv").config();

const http = require("http");
const app = require("./server");
const { PORT } = require("./config/constants");
const { validateRequiredEnv } = require("./config/oauth");
const { connectDatabase } = require("./config/database");
const logger = require("./utils/logger");
const { startPlatformSyncConsumer } = require("./consumers/platformSyncConsumer");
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
      // Don't exit on consumer startup failure - the server can still run
      // The consumer can be restarted or configured later
    }
  } catch (error) {
    logger.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
};

start();