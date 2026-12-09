"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ExternalLink,
  Layers,
  Sparkles,
  X,
  Building2,
  ArrowUpRight,
} from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import type { SiteThemeId } from "@/lib/theme";
import { cn, parseTechStack } from "@/lib/utils";

export interface ReferenceItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  clientName: string | null;
  shortDesc: string;
  fullDesc: string;
  techStack: string;
  imageUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
}

export function ReferenceShowcase({
  references,
  theme = "cyber-dark",
}: {
  references: ReferenceItem[];
  theme?: SiteThemeId;
}) {
  const isEditorial = theme === "engineering-craft";
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [activeRef, setActiveRef] = useState<ReferenceItem | null>(null);

  const categories = useMemo(() => {
    const present = Array.from(new Set(references.map((r) => r.category)));
    return ["Tümü", ...present];
  }, [references]);

  const filtered = useMemo(() => {
    if (selectedCategory === "Tümü") return references;
    return references.filter((r) => r.category === selectedCategory);
  }, [references, selectedCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveRef(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 text-sm font-medium border transition-all",
                isEditorial ? "rounded-lg" : "rounded-xl",
                active
                  ? isEditorial
                    ? "bg-white text-zinc-950 border-white font-semibold"
                    : "bg-gradient-to-r from-[#00c6ff] to-[#00e676] text-[#0b1120] border-transparent font-semibold shadow-neon-blue"
                  : isEditorial
                    ? "bg-[#121317] border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                    : "glass-card text-slate-300 hover:border-slate-600 hover:text-white"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl glass-card p-12 text-center">
          <Layers className="h-10 w-10 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">
            Bu kategoride henüz yayınlanmış referans bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const stack = parseTechStack(item.techStack);
            return (
              <article
                key={item.id}
                onClick={() => setActiveRef(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveRef(item);
                  }
                }}
                className={cn(
                  "group cursor-pointer overflow-hidden flex flex-col transition-all",
                  isEditorial
                    ? "rounded-xl bg-[#121317] border border-zinc-800 hover:border-zinc-600"
                    : "rounded-2xl glass-card glass-card-hover"
                )}
              >
                {/* Unobstructed 16:10 Website Screenshot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-800/80 bg-[#070c18]">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {!isEditorial && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b1120]/70 to-transparent" />
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {/* Category & Featured Badges placed cleanly above title */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={cn(
                          "px-2.5 py-0.5 rounded-md text-xs font-medium border",
                          isEditorial
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/25"
                            : "bg-[#00c6ff]/12 text-[#00c6ff] border-[#00c6ff]/30"
                        )}
                      >
                        {item.category}
                      </span>
                      {item.featured && (
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium border",
                            isEditorial
                              ? "bg-zinc-800 text-zinc-300 border-zinc-700"
                              : "bg-[#00e676]/12 text-[#00e676] border-[#00e676]/30"
                          )}
                        >
                          <Sparkles className="h-3 w-3" />
                          Öne Çıkan
                        </span>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className={cn(
                          "text-xl font-bold text-white transition-colors",
                          isEditorial
                            ? "group-hover:text-blue-400"
                            : "group-hover:text-[#00c6ff]"
                        )}
                      >
                        {item.title}
                      </h3>
                      <span
                        className={cn(
                          "h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors",
                          isEditorial
                            ? "bg-zinc-900 border-zinc-800 group-hover:border-zinc-600"
                            : "bg-slate-900/90 border-slate-800 group-hover:border-[#00e676]/50"
                        )}
                      >
                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                            isEditorial
                              ? "text-zinc-400 group-hover:text-white"
                              : "text-slate-400 group-hover:text-[#00e676]"
                          )}
                        />
                      </span>
                    </div>
                    {item.clientName && (
                      <p className="mt-1 text-xs font-mono text-slate-400">
                        {item.clientName}
                      </p>
                    )}
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {item.shortDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/70">
                    {stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#090f1d] text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {stack.length > 4 && (
                      <span className="px-2 py-1 rounded-md text-[11px] font-mono text-slate-400">
                        +{stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detail Modal with Sticky Action Footer */}
      {activeRef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
          onClick={() => setActiveRef(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ref-modal-title"
        >
          <div
            className={cn(
              "relative w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border",
              isEditorial
                ? "rounded-xl bg-[#121317] border-zinc-700"
                : "rounded-2xl bg-[#111827] border-slate-700/80"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {!isEditorial && (
              <div className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#00c6ff] to-[#00e676]" />
            )}
            <button
              type="button"
              onClick={() => setActiveRef(null)}
              className="absolute top-3.5 right-3.5 z-20 p-2 rounded-xl bg-[#0b1120]/90 text-slate-300 hover:text-white border border-slate-700 transition-colors"
              aria-label="Modalı kapat"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <div className="relative aspect-[16/10] max-h-64 sm:max-h-72 w-full border-b border-slate-800 bg-[#070c18]">
                <SafeImage
                  src={activeRef.imageUrl}
                  alt={activeRef.title}
                  fallbackLabel={activeRef.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-lg text-xs font-medium bg-[#00c6ff]/15 text-[#00c6ff] border border-[#00c6ff]/30">
                    {activeRef.category}
                  </span>
                  {activeRef.clientName && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                      <Building2 className="h-3.5 w-3.5 text-[#00e676]" />
                      {activeRef.clientName}
                    </span>
                  )}
                </div>

                <div>
                  <h3
                    id="ref-modal-title"
                    className="text-xl sm:text-2xl font-bold text-white"
                  >
                    {activeRef.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {activeRef.shortDesc}
                  </p>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line border-t border-slate-800 pt-4">
                  {activeRef.fullDesc}
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Kullanılan Teknolojiler
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {parseTechStack(activeRef.techStack).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0b1120] text-[#00e676] border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="shrink-0 flex flex-wrap items-center justify-end gap-3 px-5 sm:px-7 py-3.5 border-t border-slate-800 bg-[#0d1424]/95">
              <button
                type="button"
                onClick={() => setActiveRef(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 transition-colors"
              >
                Kapat
              </button>
              {activeRef.liveUrl && (
                <a
                  href={activeRef.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold transition-all",
                    isEditorial
                      ? "rounded-lg bg-white text-zinc-950 hover:bg-zinc-200"
                      : "rounded-xl text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:brightness-105"
                  )}
                >
                  Canlı Projeyi İncele
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
