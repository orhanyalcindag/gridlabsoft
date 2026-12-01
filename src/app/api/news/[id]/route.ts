import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession, requireAdminSession } from "@/lib/auth";
import { newsSchema } from "@/lib/validations";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const item = await prisma.news.findUnique({ where: { id } });

  if (!item) {
    return NextResponse.json({ error: "Haber bulunamadı." }, { status: 404 });
  }

  if (!item.published) {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Haber bulunamadı." }, { status: 404 });
    }
  }

  return NextResponse.json({ data: item });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;

  try {
    const body = await request.json();
    const parsed = newsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Geçersiz haber verisi." },
        { status: 400 }
      );
    }

    const duplicate = await prisma.news.findFirst({
      where: { slug: parsed.data.slug, NOT: { id } },
    });
    if (duplicate) {
      return NextResponse.json(
        { error: "Bu slug başka bir haber tarafından kullanılıyor." },
        { status: 409 }
      );
    }

    const updated = await prisma.news.update({
      where: { id },
      data: {
        ...parsed.data,
        coverImage: parsed.data.coverImage ?? null,
      },
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PUT /api/news/[id] error:", error);
    return NextResponse.json(
      { error: "Haber güncellenemedi." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;

  try {
    const body = await request.json();
    const data: { published?: boolean } = {};
    if (typeof body.published === "boolean") data.published = body.published;

    const updated = await prisma.news.update({
      where: { id },
      data,
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PATCH /api/news/[id] error:", error);
    return NextResponse.json(
      { error: "Haber güncellenemedi." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;

  try {
    await prisma.news.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/news/[id] error:", error);
    return NextResponse.json(
      { error: "Haber silinemedi." },
      { status: 500 }
    );
  }
}
