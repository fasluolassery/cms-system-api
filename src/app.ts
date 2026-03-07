import express, { type Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { authRouter } from "./modules/auth/auth.routes";
import { errorHandlerMiddleware, notFoundHandler } from "./shared/middlewares";
import { userRouter } from "./modules/user/user.routes";
import { adminRouter } from "./modules/admin/admin.routes";

export const createApp = (): Application => {
  const app = express();

  //! Security headers: enable later
  // app.use(helmet());

  //! Logging: add in prod if need
  // app.use(pinoHttp({ logger }));

  //! CORS configuration: move to env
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

  // Routes
  app.use("/api/auth", authRouter);
  app.use("/api/users", userRouter);
  app.use("/api/admin", adminRouter);

  // 404 handler
  app.use(notFoundHandler);

  // Global error handler
  app.use(errorHandlerMiddleware);

  return app;
};
