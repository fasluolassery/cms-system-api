import { PrismaClient } from "@prisma/client";
import { logger } from "../shared/logger/logger";

const prisma = new PrismaClient({
  log: ["error", "warn"],
});

const connectDB = async (): Promise<void> => {
  try {
    await prisma.$connect();
    logger.info("DB Connected via Prisma");
  } catch (err) {
    logger.error(err, "Database connection error: ");
    process.exit(1);
  }
};

export { prisma, connectDB };
