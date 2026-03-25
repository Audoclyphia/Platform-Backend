require("dotenv").config();

const app = require("./server");
const { PORT } = require("./config/constants");
const { validateRequiredEnv } = require("./config/oauth");
const { connectDatabase } = require("./config/database");
const logger = require("./utils/logger");

const start = async () => {
  try {
    validateRequiredEnv();
    await connectDatabase();

    app.listen(PORT, () => {
      logger.info(`Platform backend running on port ${PORT}`);
    });
  } catch (error) {
    logger.error({ err: error }, "Failed to start server");
    process.exit(1);
  }
};

start();