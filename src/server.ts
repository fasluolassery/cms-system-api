import { env, connectDB } from "./config";
import { createApp } from "./app";
import { logger } from "./shared/logger/logger";

const startServer = async () => {
  await connectDB();
  const app = createApp();

  const server = app.listen(env.PORT, () => {
    logger.info(`Server running on port ${env.PORT}`);
  });

  server.on("error", (err) => {
    logger.error(err, "Server failed to start:");
    process.exit(1);
  });
};

void startServer();
