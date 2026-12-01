import React, { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { ReferencesManager } from "@/components/admin/ReferencesManager";

export const dynamic = "force-dynamic";

export default async function AdminReferencesPage() {
  const items = await prisma.reference.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <Suspense fallback={<div className="text-slate-400">Yükleniyor...</div>}>
      <ReferencesManager
        initialItems={items.map((r) => ({
          ...r,
          createdAt: r.createdAt.toISOString(),
        }))}
      />
    </Suspense>
  );
}
