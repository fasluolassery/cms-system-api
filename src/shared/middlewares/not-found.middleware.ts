import { type Request, type Response, type NextFunction } from "express";
import { NotFoundError } from "../errors/not-found.error";
import { ResponseMessages } from "../../constants";

export const notFoundHandler = (req: Request, _res: Response, _next: NextFunction): void => {
  throw new NotFoundError(
    `${ResponseMessages.GENERIC.NOT_FOUND}: ${req.method} ${req.originalUrl}`,
  );
};
