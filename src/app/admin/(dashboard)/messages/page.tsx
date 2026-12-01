import React, { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { MessagesManager } from "@/components/admin/MessagesManager";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <Suspense fallback={<div className="text-slate-400">Yükleniyor...</div>}>
      <MessagesManager
        initialMessages={messages.map((m) => ({
          ...m,
          createdAt: m.createdAt.toISOString(),
        }))}
      />
    </Suspense>
  );
}
