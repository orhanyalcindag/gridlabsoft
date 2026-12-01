import { execSync } from "node:child_process";

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: "inherit" });
}

run("npx prisma generate");

const dbUrl = process.env.DATABASE_URL || "";
if (/^(postgres|postgresql|prisma\+postgres):\/\//i.test(dbUrl)) {
  try {
    run("npx prisma db push --skip-generate");
    run("npx prisma db seed");
  } catch (err) {
    console.warn(
      "Uyarı: Build sırasında db push/seed tamamlanamadı, next build devam ediyor:",
      err instanceof Error ? err.message : err
    );
  }
}

run("npx next build");
