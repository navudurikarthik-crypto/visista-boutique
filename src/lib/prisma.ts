import { PrismaClient } from "@prisma/client";

// Standard Next.js dev-mode singleton pattern: without this, every hot
// reload would create a brand new PrismaClient (and a new DB connection
// pool) instead of reusing one, quickly exhausting Postgres connections.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
