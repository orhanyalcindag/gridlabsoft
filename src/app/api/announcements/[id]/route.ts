import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { announcementSchema } from "@/lib/validations";

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  const { id } = await context.params;

  try {
    const body = await request.json();
    const parsed = announcementSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Geçersiz duyuru verisi." },
        { status: 400 }
      );
    }

    const updated = await prisma.announcement.update({
      where: { id },
      data: parsed.data,
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PUT /api/announcements/[id] error:", error);
    return NextResponse.json(
      { error: "Duyuru güncellenemedi." },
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
    const data: {
      published?: boolean;
      isPinned?: boolean;
      showBanner?: boolean;
    } = {};

    if (typeof body.published === "boolean") data.published = body.published;
    if (typeof body.isPinned === "boolean") data.isPinned = body.isPinned;
    if (typeof body.showBanner === "boolean") data.showBanner = body.showBanner;

    const updated = await prisma.announcement.update({
      where: { id },
      data,
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PATCH /api/announcements/[id] error:", error);
    return NextResponse.json(
      { error: "Duyuru güncellenemedi." },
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
    await prisma.announcement.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/announcements/[id] error:", error);
    return NextResponse.json(
      { error: "Duyuru silinemedi." },
      { status: 500 }
    );
  }
}
