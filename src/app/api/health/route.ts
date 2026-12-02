import { NextResponse } from "next/server";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const url = resolveDatasourceUrl();
  const scheme = url ? url.split("://")[0] : null;
  const matchingEnvKeys = Object.keys(process.env).filter((k) =>
    /db|database|postgres|prisma|jwt/i.test(k)
  );

  try {
    const [refCount, newsCount, annCount] = await Promise.all([
      prisma.reference.count(),
      prisma.news.count(),
      prisma.announcement.count(),
    ]);

    return NextResponse.json({
      ok: true,
      scheme,
      matchingEnvKeys,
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
        matchingEnvKeys,
        errorCode: e?.code || null,
        errorMessage: e?.message ? e.message.slice(0, 300) : "Unknown error",
      },
      { status: 500 }
    );
  }
}
