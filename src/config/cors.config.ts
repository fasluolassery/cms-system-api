import cors from "cors";
import { env } from "./env.config";

const origins = env.CORS_ORIGINS === "true" ? true : env.CORS_ORIGINS.split(",");

export const corsMiddleware = cors({
  origin: origins,
  credentials: true,
});
