import React from "react";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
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

  try {
    if (resolveDatasourceUrl()) {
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
    }
  } catch {
    bannerAnnouncement = null;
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
