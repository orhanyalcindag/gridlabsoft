import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession, requireAdminSession } from "@/lib/auth";
import { referenceSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true";
    const category = searchParams.get("category");

    const session = includeAll ? await getServerSession() : null;
    const onlyPublished = !(includeAll && session);

    const references = await prisma.reference.findMany({
      where: {
        ...(onlyPublished ? { published: true } : {}),
        ...(category && category !== "Tümü" ? { category } : {}),
      },
      orderBy: [{ order: "asc" }, { featured: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ data: references });
  } catch (error) {
    console.error("GET /api/references error:", error);
    return NextResponse.json(
      { error: "Referanslar yüklenemedi." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = referenceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Geçersiz form verisi." },
        { status: 400 }
      );
    }

    const existingSlug = await prisma.reference.findUnique({
      where: { slug: parsed.data.slug },
    });

    if (existingSlug) {
      return NextResponse.json(
        { error: "Bu slug değerine sahip bir referans zaten mevcut." },
        { status: 409 }
      );
    }

    const created = await prisma.reference.create({
      data: {
        ...parsed.data,
        imageUrl: parsed.data.imageUrl ?? null,
        liveUrl: parsed.data.liveUrl ?? null,
      },
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/references error:", error);
    return NextResponse.json(
      { error: "Referans oluşturulurken hata oluştu." },
      { status: 500 }
    );
  }
}
