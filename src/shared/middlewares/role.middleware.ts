import type { Response, NextFunction } from "express";
import { ForbiddenError } from "../errors";
import type { AuthRequest } from "../interfaces/auth-request.interface";
import type { Role } from "../../constants";

export const requireRole = (allowedRoles: Role[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ForbiddenError("User not authenticated");
      }

      if (!allowedRoles.includes(req.user.role)) {
        throw new ForbiddenError("You do not have permission to perform this action");
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};
