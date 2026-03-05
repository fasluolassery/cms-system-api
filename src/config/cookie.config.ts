import type { CookieOptions } from "express";
import { env } from "./env.config";

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days (should match JWT_REFRESH_EXPIRES_IN)
};
