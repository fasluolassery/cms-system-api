import type { Response, NextFunction } from "express";
import { ForbiddenError, UnauthorizedError } from "../errors";
import type { AuthRequest } from "../interfaces/auth-request.interface";
import { ResponseMessages, type Role } from "../../constants";

export const requireRole = (allowedRoles: Role[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new UnauthorizedError(ResponseMessages.GENERIC.UNAUTHORIZED);
      }

      if (!allowedRoles.includes(req.user.role)) {
        throw new ForbiddenError(ResponseMessages.GENERIC.PERMISSION_DENIED);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
