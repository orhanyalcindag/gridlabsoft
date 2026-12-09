import type { Metadata } from "next";
import { Megaphone, Pin, Calendar } from "lucide-react";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_ANNOUNCEMENTS } from "@/lib/default-content";
import { getActiveTheme, resolvePreviewTheme } from "@/lib/theme";
import { PublicShell } from "@/components/PublicShell";
import { cn, formatDateTR, getAnnouncementMeta } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Duyurular",
  description:
    "GridLab Software'den güncel duyurular, sistem güncellemeleri ve kampanyalar.",
};

export default async function AnnouncementsPage({
  searchParams,
}: {
  searchParams: Promise<{ previewTheme?: string }>;
}) {
  const params = await searchParams;
  const activeTheme = await getActiveTheme();
  const theme = resolvePreviewTheme(params?.previewTheme, activeTheme);
  const isPreview = Boolean(params?.previewTheme && params.previewTheme === theme);
  const isEditorial = theme === "engineering-craft";

  const now = new Date();
  let announcements: {
    id: string;
    title: string;
    content: string;
    type: string;
    isPinned: boolean;
    expiresAt: Date | null;
    createdAt: Date;
  }[] = DEFAULT_ANNOUNCEMENTS;

  if (resolveDatasourceUrl()) {
    try {
      const dbAnns = await prisma.announcement.findMany({
        where: {
          published: true,
          OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
        },
        orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
      });
      if (dbAnns.length > 0) announcements = dbAnns;
    } catch (err) {
      console.error("AnnouncementsPage DB query error:", err);
    }
  }

  return (
    <PublicShell themeOverride={theme} isPreview={isPreview}>
      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span
              className={
                isEditorial
                  ? "text-xs font-semibold uppercase tracking-[0.16em] text-blue-400"
                  : "text-xs font-mono uppercase tracking-widest text-[#00e676]"
              }
            >
              {isEditorial ? "Resmi Bildirimler" : "// Resmi Bildirimler"}
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Duyurular &amp; Güncellemeler
            </h1>
            <p className="mt-3 text-zinc-400">
              Hizmetlerimiz, altyapı yükseltmelerimiz ve dönemsel
              kampanyalarımız hakkında tüm aktif duyurular.
            </p>
          </div>

          {announcements.length === 0 ? (
            <div
              className={cn(
                "p-14 text-center",
                isEditorial
                  ? "rounded-xl bg-[#121317] border border-zinc-800"
                  : "rounded-2xl glass-card"
              )}
            >
              <Megaphone className="h-10 w-10 text-zinc-500 mx-auto mb-3" />
              <p className="text-zinc-300 font-medium">
                Şu anda aktif duyuru bulunmuyor.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {announcements.map((ann) => {
                const meta = getAnnouncementMeta(ann.type);
                return (
                  <article
                    key={ann.id}
                    className={cn(
                      "p-6 border",
                      isEditorial
                        ? "rounded-xl bg-[#121317] border-zinc-800"
                        : `rounded-2xl glass-card ${ann.isPinned ? meta.borderClass : "border-slate-800/90"}`
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={
                            isEditorial
                              ? "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium bg-zinc-800 text-zinc-200 border border-zinc-700"
                              : `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${meta.badgeClass}`
                          }
                        >
                          <Megaphone className="h-3.5 w-3.5" />
                          {meta.label}
                        </span>
                        {ann.isPinned && (
                          <span
                            className={
                              isEditorial
                                ? "inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/25"
                                : "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#00e676]/15 text-[#00e676] border border-[#00e676]/30"
                            }
                          >
                            <Pin className="h-3 w-3" />
                            Sabitlenmiş
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDateTR(ann.createdAt)}
                        </span>
                        {ann.expiresAt && (
                          <span className="text-zinc-500">
                            Bitiş: {formatDateTR(ann.expiresAt)}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-white mb-2">
                      {ann.title}
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
                      {ann.content}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
