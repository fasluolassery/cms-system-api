import { type Request, type Response, type NextFunction } from "express";
import { NotFoundError } from "../errors/not-found.error";

export const notFoundHandler = (req: Request, _res: Response, _next: NextFunction): void => {
  throw new NotFoundError(`Route ${req.originalUrl} not found`);
};
