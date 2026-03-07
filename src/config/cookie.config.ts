import type { CookieOptions } from "express";
import { env } from "./env.config";

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: env.COOKIE_MAX_AGE,
};
