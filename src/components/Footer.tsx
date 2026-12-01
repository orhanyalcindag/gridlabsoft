import React from "react";
import Link from "next/link";
import { Mail, Github, Linkedin, Instagram } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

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

export function Footer() {
  return (
    <footer className="relative border-t border-slate-800/90 bg-[#070b16]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00c6ff]/50 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo href="/" size="md" />
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              GridLab Software; ölçeklenebilir SaaS platformları, yüksek hızlı
              kurumsal web uygulamaları ve modern API mimarileri geliştiren
              yeni nesil yazılım mühendisliği stüdyosudur.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com/gridlabsoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GridLab Instagram"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-[#00c6ff] hover:border-[#00c6ff]/40 hover:-translate-y-0.5 transition-all"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/company/gridlabsoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GridLab LinkedIn"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-[#00c6ff] hover:border-[#00c6ff]/40 hover:-translate-y-0.5 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/gridlabsoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GridLab X"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-[#00e676] hover:border-[#00e676]/40 hover:-translate-y-0.5 transition-all"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/gridlabsoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GridLab GitHub"
                className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-[#00e676] hover:border-[#00e676]/40 hover:-translate-y-0.5 transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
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
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:info@gridlabsoft.com"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#00c6ff] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#00c6ff]" />
                  info@gridlabsoft.com
                </a>
              </li>
              <li className="text-xs font-mono text-slate-500">
                @gridlabsoft • gridlabsoft.com
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Yönetim Paneli
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} GridLab Software. Tüm hakları saklıdır.</p>
          <p className="font-mono px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800">
            Developed by{" "}
            <span className="font-semibold text-brand-gradient">GridLab</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
