"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  Newspaper,
  Megaphone,
  MessageSquare,
  Palette,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useToast } from "@/components/ToastProvider";
import { cn } from "@/lib/utils";

interface AdminSidebarShellProps {
  user: {
    name: string;
    email: string;
  };
  unreadCount: number;
  children: React.ReactNode;
}

export function AdminSidebarShell({
  user,
  unreadCount,
  children,
}: AdminSidebarShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
    { label: "Referanslar", href: "/admin/references", icon: Layers },
    { label: "Haberler", href: "/admin/news", icon: Newspaper },
    { label: "Duyurular", href: "/admin/announcements", icon: Megaphone },
    {
      label: "Mesajlar",
      href: "/admin/messages",
      icon: MessageSquare,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { label: "Temalar", href: "/admin/themes", icon: Palette },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      showToast("Güvenli çıkış yapıldı.", "info");
      router.push("/admin/login");
      router.refresh();
    } catch {
      showToast("Çıkış yapılırken hata oluştu.", "error");
    }
  };

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-slate-800/80">
        <BrandLogo href="/admin" size="sm" />
        <p className="mt-2 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
          CMS Yönetim Paneli
        </p>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all",
                active
                  ? "bg-gradient-to-r from-[#00c6ff]/15 to-[#00e676]/15 text-white border border-[#00c6ff]/30"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent"
              )}
            >
              <span className="flex items-center gap-3">
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active ? "text-[#00c6ff]" : "text-slate-400"
                  )}
                />
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#00e676]/20 text-[#00e676] border border-[#00e676]/30">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-slate-800/80">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-[#00e676] hover:bg-slate-800/40 transition-colors"
          >
            <span className="flex items-center gap-3">
              <ExternalLink className="h-4 w-4" />
              Siteyi Görüntüle
            </span>
          </a>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-800/80 space-y-3">
        <div className="px-2">
          <p className="text-xs font-semibold text-white truncate">
            {user.name}
          </p>
          <p className="text-[11px] font-mono text-slate-400 truncate">
            {user.email}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Çıkış Yap
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-200 flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-800/90 bg-[#080d1a] sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-64 h-full bg-[#080d1a] border-r border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-slate-800/80 bg-[#0b1120]/85 backdrop-blur-xl px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Menüyü aç"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <span className="text-xs font-mono text-slate-400">
              gridlabsoft.com / admin
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#00e676] bg-[#00e676]/10 border border-[#00e676]/25 px-2.5 py-1 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00e676]" />
              Oturum Aktif
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
