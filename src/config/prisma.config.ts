import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
  log: ["error", "warn"],
});

const connectDB = async (): Promise<void> => {
  try {
    await prisma.$connect();
    console.warn("DB Connected via Prisma");
  } catch (err) {
    console.error("Database connection error: ", err);
    process.exit(1);
  }
};

export { prisma, connectDB };
