import pino from "pino";

export const logger = pino({
  level: "info",
  base: {
    pid: false,
    hostname: false,
  },
  transport: {
    target: "pino-pretty",
    options: {
      translateTime: "yyyy-mm-dd HH:MM:ss",
    },
  },
});
