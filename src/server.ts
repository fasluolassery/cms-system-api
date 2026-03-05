import { env, connectDB } from "./config";
import { createApp } from "./app";

const startServer = async () => {
  await connectDB();
  const app = createApp();

  const server = app.listen(env.PORT, () => {
    console.warn(`Server running on port ${env.PORT}`);
  });

  server.on("error", (err) => {
    console.error("Server failed to start:", err);
    process.exit(1);
  });
};

void startServer();
