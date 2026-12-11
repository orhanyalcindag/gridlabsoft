"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  Palette,
  Sparkles,
  Layers,
  Crown,
} from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import type { SiteThemeId, ThemeDefinition } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemesManager({
  initialActiveTheme,
  themes,
}: {
  initialActiveTheme: SiteThemeId;
  themes: ThemeDefinition[];
}) {
  const router = useRouter();
  const { showToast } = useToast();
  const [activeTheme, setActiveTheme] =
    useState<SiteThemeId>(initialActiveTheme);
  const [savingId, setSavingId] = useState<SiteThemeId | null>(null);

  const handleActivate = async (themeId: SiteThemeId) => {
    if (themeId === activeTheme) return;
    setSavingId(themeId);
    try {
      const res = await fetch("/api/settings/theme", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: themeId }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Tema güncellenemedi.");
      }

      setActiveTheme(data.activeTheme);
      showToast("Site teması başarıyla değiştirildi.", "success");
      router.refresh();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Tema değiştirme hatası.",
        "error"
      );
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2.5">
            <Palette className="h-7 w-7 text-[#00c6ff]" />
            Tema Yönetimi
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Yayındaki sitenizin görünüm temasını seçebilir, önce canlı önizleyip
            beğenirseniz tek tıkla aktif edebilirsiniz.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {themes.map((t) => {
          const isActive = activeTheme === t.id;
          const isSaving = savingId === t.id;
          const isLight = t.id === "luxury-atelier";

          return (
            <div
              key={t.id}
              className={cn(
                "rounded-2xl glass-card p-6 flex flex-col justify-between gap-6 border transition-all",
                isActive
                  ? "border-[#00e676]/60 shadow-neon-green"
                  : "border-slate-800 hover:border-slate-700"
              )}
            >
              <div className="space-y-5">
                {/* Visual Mini Preview */}
                <div
                  className={cn(
                    "rounded-xl border overflow-hidden p-4",
                    isLight ? "border-[#C5A47E]/40" : "border-slate-800"
                  )}
                  style={{ backgroundColor: t.swatches[0] }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: isLight ? t.swatches[3] : t.swatches[2],
                        }}
                      />
                      <span
                        className={cn(
                          "text-[11px] font-mono",
                          isLight ? "text-[#141414]" : "text-slate-300"
                        )}
                      >
                        gridlabsoft.com
                      </span>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-semibold"
                      style={{
                        backgroundColor: t.swatches[2],
                        color: t.swatches[0],
                      }}
                    >
                      Teklif Al
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-7 space-y-2">
                      <div
                        className={cn(
                          "h-3 w-3/4 rounded",
                          isLight ? "bg-[#141414]/85" : "bg-white/90"
                        )}
                      />
                      <div
                        className={cn(
                          "h-2 w-full rounded",
                          isLight ? "bg-[#141414]/30" : "bg-white/30"
                        )}
                      />
                      <div
                        className={cn(
                          "h-2 w-2/3 rounded",
                          isLight ? "bg-[#141414]/20" : "bg-white/20"
                        )}
                      />
                      <div className="flex gap-2 pt-1">
                        <div
                          className="h-5 w-16 rounded"
                          style={{ backgroundColor: t.swatches[2] }}
                        />
                        <div
                          className={cn(
                            "h-5 w-14 rounded border",
                            isLight ? "border-[#C5A47E]/50" : "border-white/20"
                          )}
                          style={{ backgroundColor: t.swatches[1] }}
                        />
                      </div>
                    </div>
                    <div
                      className={cn(
                        "col-span-5 h-20 rounded-lg border p-2 flex flex-col justify-between",
                        isLight ? "border-[#C5A47E]/40" : "border-white/10"
                      )}
                      style={{ backgroundColor: t.swatches[1] }}
                    >
                      <div className="flex gap-1">
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isLight ? "bg-[#141414]/40" : "bg-white/40"
                          )}
                        />
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isLight ? "bg-[#141414]/40" : "bg-white/40"
                          )}
                        />
                      </div>
                      <div
                        className={cn(
                          "h-8 rounded border",
                          isLight
                            ? "bg-white border-[#C5A47E]/30"
                            : "bg-white/5 border-white/10"
                        )}
                      />
                      <div
                        className="h-1.5 w-1/2 rounded"
                        style={{ backgroundColor: t.swatches[3] }}
                      />
                    </div>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-slate-400">
                      {t.badge}
                    </span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#00e676]/15 text-[#00e676] border border-[#00e676]/35">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Şu An Aktif
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    {t.id === "cyber-dark" ? (
                      <Sparkles className="h-5 w-5 text-[#00c6ff]" />
                    ) : t.id === "luxury-atelier" ? (
                      <Crown className="h-5 w-5 text-[#C5A47E]" />
                    ) : (
                      <Layers className="h-5 w-5 text-blue-400" />
                    )}
                    {t.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {t.description}
                  </p>
                </div>

                {/* Swatches & Highlights */}
                <div className="space-y-3 pt-2 border-t border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Renk Paleti:</span>
                    <div className="flex items-center gap-1.5">
                      {t.swatches.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          className="h-5 w-5 rounded-md border border-slate-700"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {t.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[#00e676] mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                <a
                  href={`/?previewTheme=${t.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 border border-slate-700 text-slate-200 hover:border-[#00c6ff] hover:text-white transition-colors"
                >
                  Canlı Önizle
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  disabled={isActive || isSaving}
                  onClick={() => handleActivate(t.id)}
                  className={cn(
                    "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all",
                    isActive
                      ? "bg-[#00e676]/15 text-[#00e676] border border-[#00e676]/30 cursor-default"
                      : "text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 disabled:opacity-60"
                  )}
                >
                  {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {isActive ? "Aktif Tema" : "Bu Temayı Aktif Et"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
