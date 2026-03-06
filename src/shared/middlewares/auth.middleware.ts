import type { Response, NextFunction } from "express";
import { UnauthorizedError } from "../errors";
import { verifyAccessToken } from "../utils/jwt.util";
import type { AuthRequest } from "../interfaces/auth-request.interface";
import { logger } from "../logger/logger";

export const requireAuth = (req: AuthRequest, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedError("Missing or invalid authorization header");
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new UnauthorizedError("Token not found");
    }

    try {
      const payload = verifyAccessToken(token);
      req.user = payload;
      next();
    } catch (error) {
      if (error instanceof Error) {
        logger.error({ err: error }, "Token verification failed");
      } else {
        logger.error({ error }, "Token verification failed");
      }
      throw new UnauthorizedError("Invalid or expired token");
    }
  } catch (error) {
    next(error);
  }
};
