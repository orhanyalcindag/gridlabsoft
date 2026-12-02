import { NextRequest, NextResponse } from "next/server";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_NEWS } from "@/lib/default-content";
import { getServerSession, requireAdminSession } from "@/lib/auth";
import { newsSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("all") === "true";
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.trim();

  const filterDefault = () =>
    DEFAULT_NEWS.filter((n) => {
      const catOk = !category || category === "Tümü" || n.category === category;
      const qOk =
        !q ||
        n.title.toLowerCase().includes(q.toLowerCase()) ||
        n.summary.toLowerCase().includes(q.toLowerCase());
      return catOk && qOk;
    });

  try {
    if (!resolveDatasourceUrl()) {
      return NextResponse.json({ data: filterDefault() });
    }

    const session = includeAll ? await getServerSession() : null;
    const onlyPublished = !(includeAll && session);

    const news = await prisma.news.findMany({
      where: {
        ...(onlyPublished ? { published: true } : {}),
        ...(category && category !== "Tümü" ? { category } : {}),
        ...(q
          ? {
              OR: [
                { title: { contains: q } },
                { summary: { contains: q } },
              ],
            }
          : {}),
      },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json({ data: news });
  } catch (error) {
    console.error("GET /api/news error:", error);
    return NextResponse.json({ data: filterDefault() });
  }
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = newsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Geçersiz haber verisi." },
        { status: 400 }
      );
    }

    const existingSlug = await prisma.news.findUnique({
      where: { slug: parsed.data.slug },
    });

    if (existingSlug) {
      return NextResponse.json(
        { error: "Bu slug değerine sahip bir haber zaten mevcut." },
        { status: 409 }
      );
    }

    const created = await prisma.news.create({
      data: {
        ...parsed.data,
        coverImage: parsed.data.coverImage ?? null,
      },
    });

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/news error:", error);
    return NextResponse.json(
      { error: "Haber oluşturulamadı." },
      { status: 500 }
    );
  }
}
