import type { Metadata } from "next";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_NEWS } from "@/lib/default-content";
import { getActiveTheme, resolvePreviewTheme } from "@/lib/theme";
import { PublicShell } from "@/components/PublicShell";
import { NewsExplorer } from "@/components/NewsExplorer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Haberler & Teknoloji Blogu",
  description:
    "GridLab Software'den güncel teknoloji yazıları, şirket haberleri ve sürüm notları.",
};

export default async function NewsListPage({
  searchParams,
}: {
  searchParams: Promise<{ previewTheme?: string }>;
}) {
  const params = await searchParams;
  const activeTheme = await getActiveTheme();
  const theme = resolvePreviewTheme(params?.previewTheme, activeTheme);
  const isPreview = Boolean(params?.previewTheme && params.previewTheme === theme);
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  let news: {
    id: string;
    title: string;
    slug: string;
    category: string;
    summary: string;
    coverImage: string | null;
    publishedAt: Date;
  }[] = DEFAULT_NEWS;

  if (resolveDatasourceUrl()) {
    try {
      const dbNews = await prisma.news.findMany({
        where: { published: true },
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        select: {
          id: true,
          title: true,
          slug: true,
          category: true,
          summary: true,
          coverImage: true,
          publishedAt: true,
        },
      });
      if (dbNews.length > 0) news = dbNews;
    } catch (err) {
      console.error("NewsListPage DB query error:", err);
    }
  }

  return (
    <PublicShell themeOverride={theme} isPreview={isPreview}>
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span
              className={
                isLuxury
                  ? "text-[11px] uppercase tracking-[0.28em] text-[#A8865E] block"
                  : isEditorial
                    ? "text-xs font-semibold uppercase tracking-[0.16em] text-blue-400"
                    : "text-xs font-mono uppercase tracking-widest text-[#00c6ff]"
              }
            >
              {isLuxury
                ? "Bülten & Yazılar"
                : isEditorial
                  ? "Blog & Güncellemeler"
                  : "// GridLab Haberler & Blog"}
            </span>
            <h1
              className={
                isLuxury
                  ? "mt-2 font-serif-luxury text-3xl sm:text-5xl font-normal tracking-wide text-[#141414]"
                  : "mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
              }
            >
              Teknoloji Yazıları ve Haberler
            </h1>
            <p className={isLuxury ? "mt-3 text-[#5A5552]" : "mt-3 text-zinc-400"}>
              Modern web mimarisi, yazılım mühendisliği pratikleri ve GridLab
              ekosisteminden son gelişmeler.
            </p>
          </div>

          <NewsExplorer
            theme={theme}
            news={news.map((n) => ({
              ...n,
              publishedAt: n.publishedAt.toISOString(),
            }))}
          />
        </div>
      </section>
    </PublicShell>
  );
}
