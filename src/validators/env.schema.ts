import { z } from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z
    .string()
    .default("5000")
    .transform((val) => Number(val))
    .refine((val) => Number.isInteger(val) && val > 0, {
      message: "PORT must be a positive integer",
    }),
  COOKIE_MAX_AGE: z
    .string()
    .default("604800000")
    .transform((val) => Number(val))
    .refine((val) => Number.isInteger(val) && val > 0, {
      message: "COOKIE_MAX_AGE must be a positive integer",
    }),
  DATABASE_URL: z.string().min(1, { message: "DATABASE_URL is required" }),
  JWT_ACCESS_SECRET: z.string().min(1, { message: "JWT_ACCESS_SECRET is required" }),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_SECRET: z.string().min(1, { message: "JWT_REFRESH_SECRET is required" }),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
  CORS_ORIGINS: z.string().default("false"),
});
