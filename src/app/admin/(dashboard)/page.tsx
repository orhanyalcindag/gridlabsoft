import React from "react";
import Link from "next/link";
import {
  Layers,
  Newspaper,
  Megaphone,
  MessageSquare,
  Plus,
  ArrowRight,
  MailOpen,
  Mail,
  Palette,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getActiveTheme, SITE_THEMES } from "@/lib/theme";
import { formatDateTimeTR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const now = new Date();

  const [
    totalReferences,
    publishedNews,
    activeAnnouncements,
    unreadMessages,
    recentMessages,
    activeThemeId,
  ] = await Promise.all([
    prisma.reference.count(),
    prisma.news.count({ where: { published: true } }),
    prisma.announcement.count({
      where: {
        published: true,
        OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
      },
    }),
    prisma.contactMessage.count({ where: { isRead: false } }),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    getActiveTheme(),
  ]);

  const activeThemeMeta =
    SITE_THEMES.find((t) => t.id === activeThemeId) ?? SITE_THEMES[0];

  const stats = [
    {
      label: "Toplam Referans",
      value: totalReferences,
      icon: Layers,
      href: "/admin/references",
      accent: "text-[#00c6ff]",
    },
    {
      label: "Yayındaki Haberler",
      value: publishedNews,
      icon: Newspaper,
      href: "/admin/news",
      accent: "text-[#00e676]",
    },
    {
      label: "Aktif Duyurular",
      value: activeAnnouncements,
      icon: Megaphone,
      href: "/admin/announcements",
      accent: "text-cyan-400",
    },
    {
      label: "Okunmamış Mesajlar",
      value: unreadMessages,
      icon: MessageSquare,
      href: "/admin/messages",
      accent: unreadMessages > 0 ? "text-amber-400" : "text-slate-400",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            GridLab Software içerik ve iletişim özet görünümü.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/references?new=1"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 transition-opacity"
          >
            <Plus className="h-3.5 w-3.5" />
            Yeni Referans
          </Link>
          <Link
            href="/admin/news?new=1"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
          >
            <Plus className="h-3.5 w-3.5 text-[#00c6ff]" />
            Yeni Haber
          </Link>
          <Link
            href="/admin/announcements?new=1"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
          >
            <Plus className="h-3.5 w-3.5 text-[#00e676]" />
            Yeni Duyuru
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-2xl glass-card p-5 hover:border-[#00c6ff]/40 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">
                  {stat.label}
                </span>
                <Icon className={`h-5 w-5 ${stat.accent}`} />
              </div>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-3xl font-bold text-white font-mono">
                  {stat.value}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-600 group-hover:text-[#00c6ff] transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Active Theme Quick Banner */}
      <Link
        href="/admin/themes"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl glass-card p-5 hover:border-[#00c6ff]/50 transition-all"
      >
        <div className="flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-[#00c6ff]/15 border border-[#00c6ff]/30 flex items-center justify-center shrink-0">
            <Palette className="h-5 w-5 text-[#00c6ff]" />
          </div>
          <div>
            <p className="text-xs font-mono text-slate-400">
              AKTİF SİTE TEMASI
            </p>
            <p className="text-sm font-bold text-white">
              {activeThemeMeta.name}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00e676]">
          Temaları Önizle &amp; Değiştir
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>

      {/* Recent Contact Messages */}
      <div className="rounded-2xl glass-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">
              Son Gelen İletişim Mesajları
            </h2>
            <p className="text-xs text-slate-400">
              İletişim formundan gelen son 5 kayıt
            </p>
          </div>
          <Link
            href="/admin/messages"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#00c6ff] hover:text-[#00e676]"
          >
            Tümünü Gör
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-400">
            Henüz iletişim mesajı alınmadı.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {recentMessages.map((msg) => (
              <Link
                key={msg.id}
                href={`/admin/messages?id=${msg.id}`}
                className="flex items-start justify-between gap-4 px-6 py-4 hover:bg-slate-800/30 transition-colors"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {msg.isRead ? (
                    <MailOpen className="h-4 w-4 text-slate-500 shrink-0 mt-1" />
                  ) : (
                    <Mail className="h-4 w-4 text-[#00e676] shrink-0 mt-1" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white truncate">
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#00e676]/15 text-[#00e676] border border-[#00e676]/30">
                          Yeni
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate">
                      {msg.subject || "Konu belirtilmedi"} — {msg.email}
                    </p>
                    <p className="mt-1 text-xs text-slate-300 line-clamp-1">
                      {msg.message}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-500 shrink-0">
                  {formatDateTimeTR(msg.createdAt)}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
