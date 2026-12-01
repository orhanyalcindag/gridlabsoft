import { NextResponse } from "next/server";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = resolveDatasourceUrl();
  const scheme = url ? url.split("://")[0] : null;

  try {
    const [refCount, newsCount, annCount] = await Promise.all([
      prisma.reference.count(),
      prisma.news.count(),
      prisma.announcement.count(),
    ]);

    return NextResponse.json({
      ok: true,
      scheme,
      envFlags: {
        DATABASE_URL: Boolean(process.env.DATABASE_URL),
        POSTGRES_URL: Boolean(process.env.POSTGRES_URL),
        PRISMA_DATABASE_URL: Boolean(process.env.PRISMA_DATABASE_URL),
        JWT_SECRET: Boolean(process.env.JWT_SECRET),
      },
      counts: {
        references: refCount,
        news: newsCount,
        announcements: annCount,
      },
    });
  } catch (err) {
    const e = err as { code?: string; message?: string };
    return NextResponse.json(
      {
        ok: false,
        scheme,
        envFlags: {
          DATABASE_URL: Boolean(process.env.DATABASE_URL),
          POSTGRES_URL: Boolean(process.env.POSTGRES_URL),
          PRISMA_DATABASE_URL: Boolean(process.env.PRISMA_DATABASE_URL),
          JWT_SECRET: Boolean(process.env.JWT_SECRET),
        },
        errorCode: e?.code || null,
        errorMessage: e?.message ? e.message.slice(0, 300) : "Unknown error",
      },
      { status: 500 }
    );
  }
}
