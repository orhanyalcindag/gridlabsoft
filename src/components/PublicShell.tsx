import React from "react";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import { DEFAULT_ANNOUNCEMENTS } from "@/lib/default-content";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export async function PublicShell({
  children,
}: {
  children: React.ReactNode;
}) {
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

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1120] bg-tech-grid relative">
      <AnnouncementBanner announcement={bannerAnnouncement} />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
