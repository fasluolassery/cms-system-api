import type { Response, NextFunction } from "express";
import { UnauthorizedError } from "../errors";
import { verifyAccessToken } from "../utils/jwt.util";
import type { AuthRequest } from "../interfaces/auth-request.interface";
import { ResponseMessages } from "../../constants";

export const requireAuth = (req: AuthRequest, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedError(ResponseMessages.AUTH.MISSING_AUTH_HEADER);
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new UnauthorizedError(ResponseMessages.AUTH.ACCESS_TOKEN_REQUIRED);
    }

    try {
      const payload = verifyAccessToken(token);
      req.user = payload;
      next();
    } catch {
      throw new UnauthorizedError(ResponseMessages.AUTH.INVALID_ACCESS_TOKEN);
    }
  } catch (error) {
    next(error);
  }
};
