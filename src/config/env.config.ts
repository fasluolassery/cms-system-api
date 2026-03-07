import { config } from "dotenv";
import { z } from "zod";
import { envSchema } from "../validators/env.schema";
import { logger } from "../shared/logger/logger";

config();

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  logger.error("Invalid environment variables:");
  const formatted = z.treeifyError(parsed.error);
  console.error(JSON.stringify(formatted, null, 2));
  process.exit(1);
}

export const env = Object.freeze(parsed.data);
