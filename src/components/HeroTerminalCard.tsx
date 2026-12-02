"use client";

import React, { useState } from "react";
import {
  Terminal,
  Activity,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Sparkles,
  Globe2,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroTerminalCard() {
  const [activeTab, setActiveTab] = useState<"code" | "metrics" | "visual">(
    "visual"
  );

  return (
    <div className="relative">
      {/* Ambient Outer Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#00c6ff]/20 via-transparent to-[#00e676]/20 blur-2xl opacity-75"
      />

      {/* Floating Mini Metric Pill (top-right) */}
      <div className="hidden sm:flex items-center gap-2.5 absolute -top-5 -right-3 z-20 rounded-2xl glass-card px-3.5 py-2 border border-[#00e676]/35 shadow-xl animate-float-slow">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e676] opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00e676]" />
        </span>
        <div className="leading-tight">
          <div className="text-[10px] font-mono text-slate-400">CORE VITALS</div>
          <div className="text-xs font-mono font-bold text-white">
            100<span className="text-[#00e676]">/100</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Glass Window */}
      <div className="relative rounded-2xl glass-card shadow-2xl overflow-hidden border border-slate-700/70">
        {/* Top gradient hairline */}
        <div className="h-[2px] w-full bg-gradient-to-r from-[#00c6ff] via-[#2ce8b5] to-[#00e676]" />

        {/* Window Chrome + Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#090f1d]/95 border-b border-slate-800/90">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/85 shadow-sm" />
            <span className="h-3 w-3 rounded-full bg-amber-400/85 shadow-sm" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/85 shadow-sm" />
            <span className="ml-2 text-xs font-mono text-slate-400">
              gridlab-core
            </span>
          </div>

          <div className="inline-flex items-center rounded-xl bg-slate-900/95 p-1 border border-slate-800/90 max-w-full overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab("visual")}
              className={cn(
                "inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all",
                activeTab === "visual"
                  ? "bg-slate-800 text-white shadow-sm border border-slate-700/70"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300 shrink-0" />
              Stüdyo
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("code")}
              className={cn(
                "inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all",
                activeTab === "code"
                  ? "bg-slate-800 text-white shadow-sm border border-slate-700/70"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              )}
            >
              <Terminal className="h-3.5 w-3.5 text-[#00c6ff] shrink-0" />
              Kod Görünümü
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("metrics")}
              className={cn(
                "inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-all",
                activeTab === "metrics"
                  ? "bg-slate-800 text-white shadow-sm border border-slate-700/70"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              )}
            >
              <Activity className="h-3.5 w-3.5 text-[#00e676] shrink-0" />
              Canlı Metrikler
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "code" && (
          <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto bg-[#070c17]/70">
            <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3 pb-2.5 border-b border-slate-800/70">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#00c6ff]" />
                deploy.config.ts
              </span>
              <span className="px-2 py-0.5 rounded bg-[#00e676]/10 text-[#00e676] border border-[#00e676]/25">
                TypeScript • Strict
              </span>
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-x-4">
              <div className="select-none text-right text-slate-600 text-xs leading-relaxed">
                {Array.from({ length: 12 }, (_, idx) => (
                  <div key={idx}>{String(idx + 1).padStart(2, "0")}</div>
                ))}
              </div>
              <pre className="text-slate-300 overflow-x-auto">
                <code>
                  <span className="text-sky-400">import</span>{" "}
                  {"{ defineArchitecture } "}
                  <span className="text-sky-400">from</span>{" "}
                  <span className="text-emerald-300">&quot;@gridlab/core&quot;</span>;
                  {"\n\n"}
                  <span className="text-sky-400">export default</span>{" "}
                  <span className="text-cyan-300">defineArchitecture</span>({"{"}
                  {"\n"}
                  {"  "}brand: <span className="text-emerald-300">&quot;gridlabsoft.com&quot;</span>,
                  {"\n"}
                  {"  "}stack: [
                  <span className="text-emerald-300">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-emerald-300">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-emerald-300">&quot;Prisma&quot;</span>],
                  {"\n"}
                  {"  "}edgeRuntime: <span className="text-amber-300">true</span>,
                  {"\n"}
                  {"  "}targets: {"{"}
                  {"\n"}
                  {"    "}lighthouse: <span className="text-[#00e676]">100</span>,
                  {"\n"}
                  {"    "}ttfbMaxMs: <span className="text-[#00c6ff]">38</span>,
                  {"\n"}
                  {"    "}uptimeSLA: <span className="text-emerald-300">&quot;99.98%&quot;</span>,
                  {"\n"}
                  {"  }"},
                  {"\n"}
                  {"  "}security: <span className="text-emerald-300">&quot;zero-trust-jwt&quot;</span>,
                  {"\n"}
                  {"});"}
                </code>
              </pre>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800/70 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-[#00e676]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Production build doğrulandı
              </span>
              <span className="text-slate-500">v2.4.0-edge</span>
            </div>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="p-5 space-y-4 bg-[#070c17]/70">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#0b1120]/95 border border-slate-800 p-3.5 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-[#00e676]/60" />
                <div className="text-[11px] font-mono text-slate-400">
                  LIGHTHOUSE
                </div>
                <div className="mt-1 text-xl font-bold text-[#00e676] font-mono">
                  100/100
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  Performans & SEO
                </div>
              </div>
              <div className="rounded-xl bg-[#0b1120]/95 border border-slate-800 p-3.5 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-[#00c6ff]/60" />
                <div className="text-[11px] font-mono text-slate-400">UPTIME</div>
                <div className="mt-1 text-xl font-bold text-[#00c6ff] font-mono">
                  %99.98
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  Son 90 gün
                </div>
              </div>
              <div className="rounded-xl bg-[#0b1120]/95 border border-slate-800 p-3.5 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-cyan-400/60" />
                <div className="text-[11px] font-mono text-slate-400">TTFB</div>
                <div className="mt-1 text-xl font-bold text-white font-mono">
                  &lt;38ms
                </div>
                <div className="mt-1 text-[11px] text-slate-500">
                  Edge yanıt
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-xl bg-[#0b1120]/90 border border-slate-800 p-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-300 inline-flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-[#00c6ff]" />
                    Core Web Vitals (LCP / CLS / INP)
                  </span>
                  <span className="font-mono text-[#00e676]">Optimal • 99%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-[#00c6ff] to-[#00e676]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-300 inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#00e676]" />
                    Güvenlik & SSL/TLS Katmanı
                  </span>
                  <span className="font-mono text-[#00c6ff]">A+ Grade</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00c6ff] to-[#00e676]" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 pt-1">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#00e676] animate-pulse" />
                Tüm edge düğümleri aktif
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Globe2 className="h-3.5 w-3.5 text-[#00c6ff]" />
                IST • FRA • AMS • LON
              </span>
            </div>
          </div>
        )}

        {activeTab === "visual" && (
          <div className="p-4 bg-[#070c17]/90 space-y-3">
            <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#060a14] aspect-video flex items-center justify-center">
              <img
                src="/brand/animasyon.gif"
                alt="GridLab Software Görsel Stüdyo"
                className="h-full w-full object-contain"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b1120]/85 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b1120]/85 border border-[#00c6ff]/30 text-white font-mono backdrop-blur-md">
                  <Cpu className="h-3.5 w-3.5 text-[#00e676]" />
                  GridLab Visual Engine
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#00e676]/15 border border-[#00e676]/30 text-[#00e676] font-mono text-[11px]">
                  60 FPS
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 font-mono flex items-center justify-between">
              <span>Kurumsal dijital kimlik & etkileşimli arayüz mimarisi</span>
              <span className="text-[#00c6ff]">gridlabsoft.com</span>
            </p>
          </div>
        )}
      </div>

      {/* Bottom-left Floating Brand Motion Chip */}
      <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl glass-card px-4 py-3 border border-slate-800/80">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-xl overflow-hidden border border-[#00c6ff]/30 bg-[#0b1120] p-1 shrink-0">
            <img
              src="/brand/icon.webp"
              alt="GridLab İkon"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">
              GridLab Mimari Çekirdeği
            </p>
            <p className="text-[11px] font-mono text-slate-400 truncate">
              Sıfır kesinti • Edge SSR • Strict TypeScript
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            setActiveTab((prev) => (prev === "visual" ? "code" : "visual"))
          }
          className="px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-slate-900 border border-slate-700 text-[#00c6ff] hover:border-[#00c6ff] transition-colors shrink-0"
        >
          {activeTab === "visual" ? "Kodu Gör" : "Önizle"}
        </button>
      </div>
    </div>
  );
}
