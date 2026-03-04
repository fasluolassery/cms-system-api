import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../errors/app.error";
import { env } from "../../config/env.config";

interface ErrorResponse {
  success: false;
  message: string;
  errorCode: string;
}

export const errorHandlerMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode = 500;
  let message = "Internal Server Error";
  let errorCode = "INTERNAL_SERVER_ERROR";

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errorCode = err.errorCode;
  } else if (err instanceof Error) {
    message = err.message;
  }

  const response: ErrorResponse = {
    success: false,
    message,
    errorCode,
  };

  // Structured logging
  console.error({
    level: "error",
    statusCode,
    errorCode,
    message,
    method: req.method,
    path: req.originalUrl,
    ip: req.ip,
    ...(env.NODE_ENV === "development" && err instanceof Error ? { stack: err.stack } : {}),
  });

  res.status(statusCode).json(response);
};
