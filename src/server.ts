import { createApp } from "./app";
import { env } from "./config/env.config";

const startServer = () => {
  const app = createApp();

  const server = app.listen(env.PORT, () => {
    console.warn(`Server running on port ${env.PORT}`);
  });

  server.on("error", (err) => {
    console.error("Server failed to start:", err);
    process.exit(1);
  });
};

startServer();
