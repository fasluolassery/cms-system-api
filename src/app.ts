import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import pinoHttp from "pino-http";
import { logger } from "./shared/logger/logger";
import { notFoundHandler } from "./shared/middlewares/not-found.middleware";
import { errorHandlerMiddleware } from "./shared/middlewares/error-handler.middleware";
import { authRouter } from "./modules/auth/auth.routes";

export const createApp = (): Application => {
  const app = express();

  // Security headers
  app.use(helmet());

  // Logging
  app.use(pinoHttp({ logger }));

  // CORS configuration
  app.use(
    cors({
      origin: true,
      credentials: true,
    }),
  );

  // Body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Cookies
  app.use(cookieParser());

  // Modular Routes
  app.use("/api/auth", authRouter);

  // Health route
  app.get("/api/health", (_req: Request, res: Response) => {
    res.status(200).json({
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  });

  // 404 handler
  app.use(notFoundHandler);

  // Global error handler
  app.use(errorHandlerMiddleware);

  return app;
};
