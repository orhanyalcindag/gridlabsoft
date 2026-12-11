import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_NEWS } from "@/lib/default-content";
import { getActiveTheme, resolvePreviewTheme } from "@/lib/theme";
import { PublicShell } from "@/components/PublicShell";
import { SafeImage } from "@/components/SafeImage";
import { ShareButton } from "@/components/ShareButton";
import { cn, formatDateTR } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function findArticleBySlug(slug: string) {
  if (resolveDatasourceUrl()) {
    try {
      const dbArticle = await prisma.news.findUnique({ where: { slug } });
      if (dbArticle) return dbArticle;
    } catch {
      // fallback below
    }
  }
  return DEFAULT_NEWS.find((n) => n.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticleBySlug(slug);
  if (!article || !article.published) {
    return { title: "Haber Bulunamadı" };
  }
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function NewsDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ previewTheme?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const activeTheme = await getActiveTheme();
  const theme = resolvePreviewTheme(query?.previewTheme, activeTheme);
  const isPreview = Boolean(query?.previewTheme && query.previewTheme === theme);
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  const article = await findArticleBySlug(slug);

  if (!article || !article.published) {
    notFound();
  }

  let otherNews: {
    id: string;
    title: string;
    slug: string;
    category: string;
    publishedAt: Date;
  }[] = DEFAULT_NEWS.filter((n) => n.slug !== article.slug).slice(0, 3);
  if (resolveDatasourceUrl()) {
    try {
      const dbOther = await prisma.news.findMany({
        where: {
          published: true,
          NOT: { id: article.id },
        },
        orderBy: [{ publishedAt: "desc" }],
        take: 3,
      });
      if (dbOther.length > 0) otherNews = dbOther;
    } catch {
      // keep fallback
    }
  }

  const wordCount = article.content.trim().split(/\s+/).length;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 180));

  return (
    <PublicShell themeOverride={theme} isPreview={isPreview}>
      <article className="py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/haberler${isPreview ? `?previewTheme=${theme}` : ""}`}
            className={cn(
              "inline-flex items-center gap-2 text-sm transition-colors mb-8",
              isLuxury
                ? "text-[#5A5552] hover:text-[#141414]"
                : "text-zinc-400 hover:text-white"
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            Tüm Haberlere Dön
          </Link>

          <header className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span
                  className={cn(
                    "px-3 py-1 border font-medium",
                    isLuxury
                      ? "rounded-sm bg-[#F5ECE6] text-[#A8865E] border-[#C5A47E]/35 uppercase tracking-wider text-[11px]"
                      : isEditorial
                        ? "rounded-lg bg-blue-500/10 text-blue-400 border-blue-500/25"
                        : "rounded-lg bg-[#00c6ff]/15 text-[#00c6ff] border-[#00c6ff]/30"
                  )}
                >
                  {article.category}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono",
                    isLuxury ? "text-[#5A5552]" : "text-slate-400"
                  )}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDateTR(article.publishedAt)}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono",
                    isLuxury ? "text-[#5A5552]" : "text-slate-400"
                  )}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {readMinutes} dk okuma
                </span>
              </div>
              <ShareButton title={article.title} theme={theme} />
            </div>

            <h1
              className={
                isLuxury
                  ? "font-serif-luxury text-3xl sm:text-5xl font-normal text-[#141414] tracking-wide leading-tight"
                  : "text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-tight leading-tight"
              }
            >
              {article.title}
            </h1>

            <p
              className={
                isLuxury
                  ? "text-base sm:text-lg text-[#5A5552] leading-relaxed"
                  : "text-base sm:text-lg text-slate-300 leading-relaxed"
              }
            >
              {article.summary}
            </p>
          </header>

          {article.coverImage && (
            <div
              className={cn(
                "mt-8 overflow-hidden border aspect-video w-full",
                isLuxury
                  ? "rounded-sm border-[#C5A47E]/30 bg-[#141414]"
                  : "rounded-2xl border-slate-800 bg-[#070c18]"
              )}
            >
              <SafeImage
                src={article.coverImage}
                alt={article.title}
                fallbackLabel={article.title}
                className="h-full w-full object-contain"
              />
            </div>
          )}

          <div
            className={cn(
              "mt-10 p-6 sm:p-10 markdown-body",
              isLuxury
                ? "rounded-sm bg-white border border-[#C5A47E]/25 markdown-body-light"
                : isEditorial
                  ? "rounded-xl bg-[#121317] border border-zinc-800"
                  : "rounded-2xl glass-card"
            )}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {article.content}
            </ReactMarkdown>
          </div>

          {otherNews.length > 0 && (
            <section
              className={cn(
                "mt-16 pt-12 border-t",
                isLuxury ? "border-[#C5A47E]/30" : "border-zinc-800/80"
              )}
            >
              <h2
                className={
                  isLuxury
                    ? "font-serif-luxury text-2xl text-[#141414] mb-6"
                    : "text-xl font-bold text-white mb-6"
                }
              >
                Diğer Haberler
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {otherNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/haberler/${item.slug}${isPreview ? `?previewTheme=${theme}` : ""}`}
                    className={cn(
                      "group p-4 transition-all",
                      isLuxury
                        ? "rounded-sm bg-white border border-[#C5A47E]/25 hover:border-[#C5A47E]"
                        : isEditorial
                          ? "rounded-xl bg-[#121317] border border-zinc-800 hover:border-zinc-600"
                          : "rounded-2xl glass-card hover:border-[#00c6ff]/50"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[11px] font-mono",
                        isLuxury
                          ? "text-[#A8865E]"
                          : isEditorial
                            ? "text-blue-400"
                            : "text-[#00c6ff]"
                      )}
                    >
                      {item.category}
                    </span>
                    <h3
                      className={cn(
                        "mt-1.5 text-sm font-bold transition-colors line-clamp-2",
                        isLuxury
                          ? "font-serif-luxury text-base font-normal text-[#141414] group-hover:text-[#A8865E]"
                          : isEditorial
                            ? "text-white group-hover:text-blue-400"
                            : "text-white group-hover:text-[#00c6ff]"
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-xs font-mono",
                        isLuxury ? "text-[#5A5552]" : "text-zinc-400"
                      )}
                    >
                      {formatDateTR(item.publishedAt)}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </PublicShell>
  );
}
