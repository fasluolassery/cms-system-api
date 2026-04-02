import type { Response, NextFunction } from "express";
import { UnauthorizedError } from "../errors";
import { verifyAccessToken, type TokenPayload } from "../utils/jwt.util";
import type { AuthRequest } from "../interfaces/auth-request.interface";
import { ResponseMessages } from "../../constants";
import { prisma } from "../../config/prisma.config";

export const requireAuth = async (req: AuthRequest, _res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedError(ResponseMessages.AUTH.MISSING_AUTH_HEADER);
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new UnauthorizedError(ResponseMessages.AUTH.ACCESS_TOKEN_REQUIRED);
    }

    let payload: TokenPayload;
    try {
      payload = verifyAccessToken(token);
    } catch {
      throw new UnauthorizedError(ResponseMessages.AUTH.INVALID_ACCESS_TOKEN);
    }

    // Verify the user still exists and is active in the database
    const user = await prisma.user.findUnique({ where: { id: payload.id } });

    if (!user) {
      throw new UnauthorizedError(ResponseMessages.AUTH.SESSION_INVALID);
    }

    if (user.isBlocked) {
      throw new UnauthorizedError(ResponseMessages.AUTH.ACCOUNT_BLOCKED);
    }

    // Ensure role reflects current DB value (prevents role elevation via stale token)
    req.user = { ...payload, role: user.role } as TokenPayload;

    next();
  } catch (error) {
    next(error);
  }
};
