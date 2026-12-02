import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export function resolveDatasourceUrl(): string | undefined {
  const dbUrl = process.env.DATABASE_URL;
  const directPgCandidates = [
    process.env.POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.POSTGRES_URL_NON_POOLING,
  ];

  // Also check prefixed Vercel Storage env vars (e.g., STORAGE_POSTGRES_URL)
  for (const [key, val] of Object.entries(process.env)) {
    if (
      val &&
      /^(postgres|postgresql):\/\//i.test(val) &&
      /_(POSTGRES_URL|POSTGRES_PRISMA_URL|DATABASE_URL)$/i.test(key)
    ) {
      directPgCandidates.push(val);
    }
  }

  const firstDirectPg = directPgCandidates.find(
    (v) => v && /^(postgres|postgresql):\/\//i.test(v)
  );

  if (dbUrl && !dbUrl.startsWith("prisma+postgres://")) {
    return dbUrl;
  }

  if (firstDirectPg) {
    return firstDirectPg;
  }

  return dbUrl || process.env.PRISMA_DATABASE_URL;
}

const datasourceUrl = resolveDatasourceUrl();

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    ...(datasourceUrl ? { datasourceUrl } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
