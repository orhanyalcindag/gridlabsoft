import React, { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { AnnouncementsManager } from "@/components/admin/AnnouncementsManager";

export const dynamic = "force-dynamic";

export default async function AdminAnnouncementsPage() {
  const items = await prisma.announcement.findMany({
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
  });

  return (
    <Suspense fallback={<div className="text-slate-400">Yükleniyor...</div>}>
      <AnnouncementsManager
        initialItems={items.map((a) => ({
          ...a,
          expiresAt: a.expiresAt ? a.expiresAt.toISOString() : null,
          createdAt: a.createdAt.toISOString(),
        }))}
      />
    </Suspense>
  );
}
