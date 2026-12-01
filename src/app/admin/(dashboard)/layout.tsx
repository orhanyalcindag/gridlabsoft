import React from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminSidebarShell } from "@/components/admin/AdminSidebarShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();
  if (!session) {
    redirect("/admin/login");
  }

  const unreadCount = await prisma.contactMessage.count({
    where: { isRead: false },
  });

  return (
    <AdminSidebarShell
      user={{ name: session.name, email: session.email }}
      unreadCount={unreadCount}
    >
      {children}
    </AdminSidebarShell>
  );
}
