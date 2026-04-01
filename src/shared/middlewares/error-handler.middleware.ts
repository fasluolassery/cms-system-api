import { type Request, type Response, type NextFunction } from "express";
import multer from "multer";
import { AppError } from "../errors/app.error";
import { StatusCodes, ResponseMessages, ErrorCodes } from "../../constants/status-codes.constant";
import { ValidationError } from "../errors/validation.error";
import { logger } from "../logger/logger";

interface ErrorResponse {
  success: false;
  message: string;
  errorCode: string;
  details?: unknown;
}

export const errorHandlerMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  let statusCode: number = StatusCodes.INTERNAL_SERVER_ERROR;
  let message: string = ResponseMessages.GENERIC.INTERNAL_SERVER_ERROR;
  let errorCode: string = ErrorCodes.INTERNAL_SERVER_ERROR;
  let details: unknown = undefined;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errorCode = err.errorCode;
    if (err instanceof ValidationError) {
      details = err.details;
    }
  } else if (err instanceof multer.MulterError) {
    statusCode = StatusCodes.BAD_REQUEST;
    errorCode = ErrorCodes.BAD_REQUEST;

    if (err.code === "LIMIT_FILE_SIZE") {
      message = "Image upload failed. Files must be 5MB or smaller.";
    } else {
      message = err.message;
    }
  } else if (err instanceof Error) {
    message = err.message;
  }

  const response: ErrorResponse = {
    success: false,
    message,
    errorCode,
    ...(details ? { details } : {}),
  };

  // Structured logging
  logger.error({
    level: "error",
    statusCode,
    errorCode,
    message,
    method: req.method,
    path: req.originalUrl,
    // ip: req.ip,
    // ...(env.NODE_ENV === "development" && err instanceof Error ? { stack: err.stack } : {}),
  });

  res.status(statusCode).json(response);
};
