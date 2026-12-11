import React from "react";
import Link from "next/link";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_ANNOUNCEMENTS } from "@/lib/default-content";
import { getActiveTheme, type SiteThemeId } from "@/lib/theme";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export async function PublicShell({
  children,
  themeOverride,
  isPreview = false,
}: {
  children: React.ReactNode;
  themeOverride?: SiteThemeId;
  isPreview?: boolean;
}) {
  const theme = themeOverride ?? (await getActiveTheme());
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  const now = new Date();
  let bannerAnnouncement: { id: string; title: string; type: string } | null =
    null;

  if (resolveDatasourceUrl()) {
    try {
      bannerAnnouncement = await prisma.announcement.findFirst({
        where: {
          published: true,
          showBanner: true,
          OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
        },
        orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
        select: {
          id: true,
          title: true,
          type: true,
        },
      });
    } catch {
      const fallbackBanner = DEFAULT_ANNOUNCEMENTS.find(
        (a) => a.published && a.showBanner
      );
      bannerAnnouncement = fallbackBanner
        ? {
            id: fallbackBanner.id,
            title: fallbackBanner.title,
            type: fallbackBanner.type,
          }
        : null;
    }
  } else {
    const fallbackBanner = DEFAULT_ANNOUNCEMENTS.find(
      (a) => a.published && a.showBanner
    );
    bannerAnnouncement = fallbackBanner
      ? {
          id: fallbackBanner.id,
          title: fallbackBanner.title,
          type: fallbackBanner.type,
        }
      : null;
  }

  const themeLabel =
    theme === "luxury-atelier"
      ? "Tema 3 (Sessiz Lüks Atölye)"
      : theme === "engineering-craft"
        ? "Tema 2 (Elit Stüdyo)"
        : "Tema 1 (Koyu Teknoloji)";

  return (
    <div
      className={
        isLuxury
          ? "min-h-screen flex flex-col bg-[#FAF6F3] text-[#141414] font-sans-luxury relative"
          : isEditorial
            ? "min-h-screen flex flex-col bg-[#08090c] text-zinc-200 relative"
            : "min-h-screen flex flex-col bg-[#0b1120] bg-tech-grid relative"
      }
    >
      {isPreview && (
        <div
          className={
            isLuxury
              ? "bg-[#F5ECE6] border-b border-[#C5A47E]/40 text-[#141414] text-xs py-1.5 px-4 text-center flex items-center justify-center gap-3 z-50"
              : "bg-zinc-900 border-b border-zinc-800 text-zinc-200 text-xs py-1.5 px-4 text-center flex items-center justify-center gap-3 z-50"
          }
        >
          <span>
            Önizleme Modu: <strong>{themeLabel}</strong>
          </span>
          <Link
            href="/admin/themes"
            className="underline font-semibold hover:opacity-80"
          >
            Yönetim Paneline Dön
          </Link>
        </div>
      )}
      <AnnouncementBanner announcement={bannerAnnouncement} theme={theme} />
      <Navbar theme={theme} isPreview={isPreview} />
      <main className="flex-1">{children}</main>
      <Footer theme={theme} />
    </div>
  );
}
