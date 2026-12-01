import React, { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { NewsManager } from "@/components/admin/NewsManager";

export const dynamic = "force-dynamic";

export default async function AdminNewsPage() {
  const items = await prisma.news.findMany({
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  return (
    <Suspense fallback={<div className="text-slate-400">Yükleniyor...</div>}>
      <NewsManager
        initialItems={items.map((n) => ({
          ...n,
          publishedAt: n.publishedAt.toISOString(),
        }))}
      />
    </Suspense>
  );
}
