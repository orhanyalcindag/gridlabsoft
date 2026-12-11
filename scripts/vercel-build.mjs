import { execSync } from "node:child_process";

function resolveDbUrl() {
  const dbUrl = process.env.DATABASE_URL;
  const candidates = [
    process.env.POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.POSTGRES_URL_NON_POOLING,
  ];

  for (const [key, val] of Object.entries(process.env)) {
    if (
      val &&
      /^(postgres|postgresql):\/\//i.test(val) &&
      /_(POSTGRES_URL|POSTGRES_PRISMA_URL|DATABASE_URL)$/i.test(key)
    ) {
      candidates.push(val);
    }
  }

  const directPg = candidates.find(
    (v) => v && /^(postgres|postgresql):\/\//i.test(v)
  );

  if (dbUrl && !dbUrl.startsWith("prisma+postgres://")) {
    return dbUrl;
  }
  return directPg || dbUrl || process.env.PRISMA_DATABASE_URL || "";
}

function run(cmd, extraEnv = {}) {
  console.log(`> ${cmd}`);
  execSync(cmd, {
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
}

const resolvedDbUrl = resolveDbUrl();
console.log(
  "Build DB URL detected:",
  resolvedDbUrl ? resolvedDbUrl.split("://")[0] + "://..." : "NONE"
);

run("npx prisma generate", resolvedDbUrl ? { DATABASE_URL: resolvedDbUrl } : {});

if (/^(postgres|postgresql|prisma\+postgres|mysql):\/\//i.test(resolvedDbUrl)) {
  try {
    run("npx prisma db push --skip-generate", { DATABASE_URL: resolvedDbUrl });
    run("npx prisma db seed", { DATABASE_URL: resolvedDbUrl });
  } catch (err) {
    console.warn(
      "Uyarı: Build sırasında db push/seed tamamlanamadı, next build devam ediyor:",
      err instanceof Error ? err.message : err
    );
  }
}

run("npx next build");
