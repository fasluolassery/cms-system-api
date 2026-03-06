import type { Request } from "express";
import type { TokenPayload } from "../utils/jwt.util";

export interface AuthRequest extends Request {
  user?: TokenPayload;
}
