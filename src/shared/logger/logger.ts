import pino from "pino";
import { env } from "../../config/env.config";

export const logger = pino({
  level: env.NODE_ENV === "development" ? "debug" : "info",
  transport: {
    target: "pino-pretty",
    options: {
      colorize: true,
      translateTime: "yyyy-mm-dd HH:MM:ss.l o",
    },
  },
});
