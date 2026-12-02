import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { requireAdminSession } from "@/lib/auth";

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
};

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Lütfen yüklenecek bir görsel dosyası seçin." },
        { status: 400 }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "Boş dosya yüklenemez." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Dosya boyutu en fazla 5 MB olabilir." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_MIME_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        {
          error:
            "Desteklenmeyen dosya türü. Sadece PNG, JPG, WEBP, GIF veya SVG yükleyebilirsiniz.",
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const safeBase = file.name
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 32);

    const uniqueSuffix = crypto.randomBytes(6).toString("hex");
    const filename = `${Date.now()}-${safeBase || "image"}-${uniqueSuffix}${ext}`;

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    const targetPath = path.join(uploadDir, filename);

    await writeFile(targetPath, buffer);

    return NextResponse.json({
      url: `/api/uploads/${filename}`,
      publicPath: `/uploads/${filename}`,
      filename,
    });
  } catch (error) {
    console.error("Upload error:", error);
    const errCode = (error as { code?: string })?.code;
    if (errCode === "EROFS" || errCode === "EACCES") {
      return NextResponse.json(
        {
          error:
            "Sunucusuz ortamda yerel diske dosya yazma kısıtlıdır; lütfen harici görsel URL'si girin.",
        },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Görsel yüklenirken bir hata oluştu." },
      { status: 500 }
    );
  }
}
