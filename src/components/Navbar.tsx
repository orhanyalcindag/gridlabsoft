"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import type { SiteThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Hizmetler", href: "/#hizmetler" },
  { label: "Referanslar", href: "/#referanslar" },
  { label: "Haberler", href: "/haberler" },
  { label: "Duyurular", href: "/duyurular" },
  { label: "Süreç", href: "/#surec" },
  { label: "İletişim", href: "/#iletisim" },
];

export function Navbar({
  theme = "cyber-dark",
  isPreview = false,
}: {
  theme?: SiteThemeId;
  isPreview?: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  const withPreview = (href: string) => {
    if (!isPreview) return href;
    if (href.startsWith("/#")) {
      return `/?previewTheme=${theme}${href.slice(1)}`;
    }
    return `${href}?previewTheme=${theme}`;
  };

  if (isLuxury) {
    const leftLinks = NAV_LINKS.slice(0, 4);
    const rightLinks = NAV_LINKS.slice(4);

    return (
      <header className="sticky top-0 z-40 w-full bg-[#FAF6F3]/95 backdrop-blur-md border-b border-[#C5A47E]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-[1fr_auto_1fr] min-h-[82px] py-2 items-center gap-4">
            {/* Left: Mobile Menu + Desktop Links */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden p-2 -ml-2 text-[#141414] hover:text-[#A8865E] transition-colors"
                aria-label="Menüyü aç/kapat"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>

              <nav className="hidden lg:flex items-center gap-5">
                {leftLinks.map((item) => {
                  const isActive =
                    !item.href.startsWith("/#") &&
                    pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={withPreview(item.href)}
                      className={cn(
                        "text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap",
                        isActive
                          ? "text-[#141414] font-semibold border-b border-[#C5A47E] pb-0.5"
                          : "text-[#141414]/80 hover:text-[#A8865E]"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Center: Brand Logo */}
            <div className="shrink-0 py-1">
              <BrandLogo href={withPreview("/")} size="md" theme={theme} />
            </div>

            {/* Right: Links + CTA */}
            <div className="flex items-center justify-end gap-5">
              <nav className="hidden lg:flex items-center gap-5">
                {rightLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={withPreview(item.href)}
                    className="text-[11px] uppercase tracking-[0.14em] text-[#141414]/80 hover:text-[#A8865E] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link
                href={withPreview("/#iletisim")}
                className="hidden sm:inline-flex items-center gap-2 bg-[#141414] text-[#FAF6F3] px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[#141414]/90 transition-colors rounded-sm shrink-0"
              >
                Teklif Al
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#C5A47E]/30 bg-[#FAF6F3] px-4 py-5 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={withPreview(item.href)}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-xs uppercase tracking-[0.16em] text-[#141414] hover:text-[#A8865E] border-b border-[#C5A47E]/15"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3">
              <Link
                href={withPreview("/#iletisim")}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#141414] text-[#FAF6F3] px-5 py-3 text-xs uppercase tracking-[0.2em] rounded-sm"
              >
                Teklif Al
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </header>
    );
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b backdrop-blur-xl",
        isEditorial
          ? "border-zinc-800/90 bg-[#09090b]/95"
          : "border-slate-800/80 bg-[#0b1120]/75 backdrop-blur-2xl"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <BrandLogo href={withPreview("/")} size="md" theme={theme} />

        <nav
          className={cn(
            "hidden md:flex items-center gap-1",
            isEditorial
              ? ""
              : "rounded-full bg-[#0f172a]/70 border border-slate-800/80 px-2 py-1"
          )}
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              !item.href.startsWith("/#") && pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={withPreview(item.href)}
                className={cn(
                  "px-3.5 py-1.5 text-sm font-medium transition-all",
                  isEditorial ? "rounded-lg" : "rounded-full",
                  isActive
                    ? isEditorial
                      ? "text-white bg-zinc-800"
                      : "text-white bg-slate-800 shadow-sm"
                    : isEditorial
                      ? "text-zinc-400 hover:text-white hover:bg-zinc-900"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href={withPreview("/#iletisim")}
            className={cn(
              "inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold transition-all",
              isEditorial
                ? "rounded-full bg-white text-zinc-950 hover:bg-zinc-200"
                : "rounded-xl text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:brightness-105 shadow-neon-blue"
            )}
          >
            Teklif Al
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={cn(
            "md:hidden p-2 rounded-lg border",
            isEditorial
              ? "text-zinc-300 hover:text-white hover:bg-zinc-900 border-zinc-800"
              : "text-slate-300 hover:text-white hover:bg-slate-800/60 border-slate-800"
          )}
          aria-label="Menüyü aç/kapat"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={cn(
            "md:hidden border-t backdrop-blur-xl px-4 py-4 space-y-1",
            isEditorial
              ? "border-zinc-800 bg-[#09090b]"
              : "border-slate-800 bg-[#0b1120]/95"
          )}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={withPreview(item.href)}
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-zinc-200 hover:text-white hover:bg-zinc-800/60"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              href={withPreview("/#iletisim")}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold",
                isEditorial
                  ? "rounded-lg bg-white text-zinc-950"
                  : "rounded-xl text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676]"
              )}
            >
              Teklif Al
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
