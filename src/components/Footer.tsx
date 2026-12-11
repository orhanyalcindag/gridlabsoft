import React from "react";
import Link from "next/link";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import type { SiteThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer({ theme = "cyber-dark" }: { theme?: SiteThemeId }) {
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  if (isLuxury) {
    return (
      <footer className="bg-[#F5ECE6] border-t border-[#C5A47E]/30 text-[#141414]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="lg:col-span-2 space-y-5">
              <BrandLogo href="/" size="md" theme={theme} />
              <p className="text-xs leading-relaxed text-[#5A5552] max-w-sm">
                Özgün arayüzlerin modern yazılım mühendisliğiyle buluştuğu butik
                kurumsal web ve dijital ürün atölyesi.
              </p>
              <div className="flex items-center gap-3 pt-1">
                {[
                  {
                    href: "https://instagram.com/gridlabsoft",
                    label: "GridLab Instagram",
                    Icon: Instagram,
                  },
                  {
                    href: "https://linkedin.com/company/gridlabsoft",
                    label: "GridLab LinkedIn",
                    Icon: Linkedin,
                  },
                  {
                    href: "https://x.com/gridlabsoft",
                    label: "GridLab X",
                    Icon: XIcon,
                  },
                  {
                    href: "https://github.com/gridlabsoft",
                    label: "GridLab GitHub",
                    Icon: Github,
                  },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center border border-[#C5A47E]/40 bg-white text-[#141414] hover:border-[#141414] transition-colors rounded-sm"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif-luxury text-lg tracking-[0.16em] uppercase mb-5 text-[#141414]">
                Keşfet
              </h3>
              <ul className="space-y-2.5 text-xs tracking-wide text-[#5A5552]">
                <li>
                  <Link href="/#hizmetler" className="hover:text-[#141414] transition-colors">
                    Hizmetler
                  </Link>
                </li>
                <li>
                  <Link href="/#referanslar" className="hover:text-[#141414] transition-colors">
                    Referanslar
                  </Link>
                </li>
                <li>
                  <Link href="/haberler" className="hover:text-[#141414] transition-colors">
                    Haberler &amp; Bülten
                  </Link>
                </li>
                <li>
                  <Link href="/duyurular" className="hover:text-[#141414] transition-colors">
                    Duyurular
                  </Link>
                </li>
                <li>
                  <Link href="/#surec" className="hover:text-[#141414] transition-colors">
                    Çalışma Süreci
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-serif-luxury text-lg tracking-[0.16em] uppercase mb-5 text-[#141414]">
                Atölye &amp; İletişim
              </h3>
              <ul className="space-y-3 text-xs text-[#5A5552]">
                <li>
                  <a
                    href="mailto:info@gridlabsoft.com"
                    className="inline-flex items-center gap-2 text-[#141414] hover:text-[#A8865E] transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#A8865E]" strokeWidth={1.5} />
                    info@gridlabsoft.com
                  </a>
                </li>
                <li>@gridlabsoft • gridlabsoft.com</li>
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="text-xs text-[#5A5552] hover:text-[#141414] transition-colors underline underline-offset-4"
                  >
                    Yönetim Paneli
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#C5A47E]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.12em] uppercase text-[#5A5552]">
            <p>&copy; {new Date().getFullYear()} GridLab Software. Tüm Hakları Saklıdır.</p>
            <div className="flex items-center gap-3">
              <span>Kurumsal Web &amp; Yazılım Mühendisliği</span>
              <span>&bull;</span>
              <span className="text-[#141414] font-medium">GridLab Studio</span>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer
      className={cn(
        "relative border-t",
        isEditorial
          ? "border-zinc-800/90 bg-[#09090b]"
          : "border-slate-800/90 bg-[#070b16]"
      )}
    >
      {!isEditorial && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00c6ff]/50 to-transparent"
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo href="/" size="md" theme={theme} />
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              GridLab Software; kurumlar ve işletmeler için özel web yazılımları,
              sektörel portallar, e-ticaret çözümleri ve yüksek hızlı dijital
              ürünler geliştiren yazılım mühendisliği ekibidir.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  href: "https://instagram.com/gridlabsoft",
                  label: "GridLab Instagram",
                  Icon: Instagram,
                },
                {
                  href: "https://linkedin.com/company/gridlabsoft",
                  label: "GridLab LinkedIn",
                  Icon: Linkedin,
                },
                {
                  href: "https://x.com/gridlabsoft",
                  label: "GridLab X",
                  Icon: XIcon,
                },
                {
                  href: "https://github.com/gridlabsoft",
                  label: "GridLab GitHub",
                  Icon: Github,
                },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={cn(
                    "p-2.5 rounded-xl border transition-all",
                    isEditorial
                      ? "bg-[#121317] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600"
                      : "bg-slate-900/90 border-slate-800 text-slate-400 hover:text-[#00c6ff] hover:border-[#00c6ff]/40 hover:-translate-y-0.5"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/#hizmetler" className="hover:text-white transition-colors">
                  Hizmetler
                </Link>
              </li>
              <li>
                <Link href="/#referanslar" className="hover:text-white transition-colors">
                  Referanslar
                </Link>
              </li>
              <li>
                <Link href="/haberler" className="hover:text-white transition-colors">
                  Haberler & Blog
                </Link>
              </li>
              <li>
                <Link href="/duyurular" className="hover:text-white transition-colors">
                  Duyurular
                </Link>
              </li>
              <li>
                <Link href="/#surec" className="hover:text-white transition-colors">
                  Çalışma Süreci
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              İletişim
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href="mailto:info@gridlabsoft.com"
                  className={cn(
                    "inline-flex items-center gap-2 text-zinc-300 transition-colors",
                    isEditorial ? "hover:text-white" : "hover:text-[#00c6ff]"
                  )}
                >
                  <Mail
                    className={cn(
                      "h-4 w-4",
                      isEditorial ? "text-blue-400" : "text-[#00c6ff]"
                    )}
                  />
                  info@gridlabsoft.com
                </a>
              </li>
              <li className="text-xs font-mono text-zinc-500">
                @gridlabsoft • gridlabsoft.com
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  Yönetim Paneli
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} GridLab Software. Tüm hakları saklıdır.</p>
          {isEditorial ? (
            <p className="text-zinc-400">
              GridLab Software • Kurumsal Yazılım Mühendisliği
            </p>
          ) : (
            <p className="font-mono px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800">
              Developed by{" "}
              <span className="font-semibold text-brand-gradient">GridLab</span>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
