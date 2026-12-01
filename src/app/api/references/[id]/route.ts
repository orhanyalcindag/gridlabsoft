import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession, requireAdminSession } from "@/lib/auth";
import { referenceSchema } from "@/lib/validations";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const item = await prisma.reference.findUnique({ where: { id } });

  if (!item) {
    return NextResponse.json({ error: "Referans bulunamadı." }, { status: 404 });
  }

  if (!item.published) {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Referans bulunamadı." }, { status: 404 });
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
    const parsed = referenceSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Geçersiz form verisi." },
        { status: 400 }
      );
    }

    const duplicate = await prisma.reference.findFirst({
      where: { slug: parsed.data.slug, NOT: { id } },
    });
    if (duplicate) {
      return NextResponse.json(
        { error: "Bu slug başka bir referans tarafından kullanılıyor." },
        { status: 409 }
      );
    }

    const updated = await prisma.reference.update({
      where: { id },
      data: {
        ...parsed.data,
        imageUrl: parsed.data.imageUrl ?? null,
        liveUrl: parsed.data.liveUrl ?? null,
      },
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PUT /api/references/[id] error:", error);
    return NextResponse.json(
      { error: "Referans güncellenemedi." },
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
    const data: { published?: boolean; featured?: boolean; order?: number } = {};
    if (typeof body.published === "boolean") data.published = body.published;
    if (typeof body.featured === "boolean") data.featured = body.featured;
    if (typeof body.order === "number") data.order = body.order;

    const updated = await prisma.reference.update({
      where: { id },
      data,
    });
    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PATCH /api/references/[id] error:", error);
    return NextResponse.json(
      { error: "Referans güncellenemedi." },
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
    await prisma.reference.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/references/[id] error:", error);
    return NextResponse.json(
      { error: "Referans silinemedi." },
      { status: 500 }
    );
  }
}
