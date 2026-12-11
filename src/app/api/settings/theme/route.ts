import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { getActiveTheme, SITE_THEMES } from "@/lib/theme";

const themeUpdateSchema = z.object({
  theme: z.enum(["cyber-dark", "engineering-craft", "luxury-atelier"]),
});

export async function GET() {
  const activeTheme = await getActiveTheme();
  return NextResponse.json({
    activeTheme,
    themes: SITE_THEMES,
  });
}

export async function PUT(request: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = themeUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Geçersiz tema seçimi." },
        { status: 400 }
      );
    }

    const updated = await prisma.siteSetting.upsert({
      where: { key: "activeTheme" },
      update: { value: parsed.data.theme },
      create: { key: "activeTheme", value: parsed.data.theme },
    });

    revalidatePath("/", "layout");
    revalidatePath("/haberler", "page");
    revalidatePath("/duyurular", "page");

    return NextResponse.json({ activeTheme: updated.value });
  } catch (error) {
    console.error("PUT /api/settings/theme error:", error);
    return NextResponse.json(
      { error: "Tema kaydedilirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
