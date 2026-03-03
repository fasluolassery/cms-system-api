import express, { type Application, type Request, type Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { notFoundHandler } from "./middlewares/not-found.middleware";
import { errorHandlerMiddleware } from "./middlewares/error-handler.middleware";

export const createApp = (): Application => {
  const app = express();

  // Security headers
  //! app.use(helmet());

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
