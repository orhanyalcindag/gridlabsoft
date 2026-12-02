import { NextRequest, NextResponse } from "next/server";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_ANNOUNCEMENTS } from "@/lib/default-content";
import { getServerSession, requireAdminSession } from "@/lib/auth";
import { announcementSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    if (!resolveDatasourceUrl()) {
      return NextResponse.json({ data: DEFAULT_ANNOUNCEMENTS });
    }

    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true";

    const session = includeAll ? await getServerSession() : null;
    const onlyActive = !(includeAll && session);
    const now = new Date();

    const announcements = await prisma.announcement.findMany({
      where: onlyActive
        ? {
            published: true,
            OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
          }
        : undefined,
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ data: announcements });
  } catch (error) {
    console.error("GET /api/announcements error:", error);
    return NextResponse.json({ data: DEFAULT_ANNOUNCEMENTS });
  }
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = announcementSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Geçersiz duyuru verisi." },
        { status: 400 }
      );
    }

    const created = await prisma.announcement.create({
      data: parsed.data,
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/announcements error:", error);
    return NextResponse.json(
      { error: "Duyuru oluşturulamadı." },
      { status: 500 }
    );
  }
}
