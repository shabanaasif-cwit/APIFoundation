import { PrismaClient } from "@prisma/client";

/**
 * Singleton pattern for PrismaClient.
 * In development, Next.js 'Fast Refresh' re-runs this file, 
 * which could create multiple database connections.
 * This pattern ensures we reuse the same connection.
 */

const prismaClientSingleton = () => {
  return new PrismaClient({
    // Keep detailed logs in development, only errors in production
    log: process.env.NODE_ENV === "development" 
      ? ["query", "info", "warn", "error"] 
      : ["error"],
  });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

// We use 'globalThis' to store the instance across hot-reloads
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined;
};

// Export the database instance
export const db = globalForPrisma.prisma ?? prismaClientSingleton();

// If not in production, save the instance to the global object
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;