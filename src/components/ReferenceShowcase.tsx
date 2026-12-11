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
  const isLuxury = theme === "luxury-atelier";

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
      {/* Filter Tabs */}
      <div
        className={cn(
          "flex flex-wrap items-center mb-8",
          isLuxury
            ? "gap-6 border-b border-[#C5A47E]/30 pb-3"
            : isEditorial
              ? "gap-6 border-b border-zinc-800 pb-3"
              : "gap-2"
        )}
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "transition-all",
                isLuxury
                  ? cn(
                      "text-xs uppercase tracking-[0.18em] pb-3 -mb-3 border-b-2",
                      active
                        ? "text-[#141414] border-[#C5A47E] font-semibold"
                        : "text-[#5A5552] border-transparent hover:text-[#141414]"
                    )
                  : isEditorial
                    ? cn(
                        "text-sm font-medium pb-3 -mb-3 border-b-2",
                        active
                          ? "text-white border-white font-semibold"
                          : "text-zinc-500 border-transparent hover:text-zinc-200"
                      )
                    : cn(
                        "px-4 py-2 rounded-xl border text-sm font-medium",
                        active
                          ? "bg-gradient-to-r from-[#00c6ff] to-[#00e676] text-[#0b1120] border-transparent font-semibold shadow-neon-blue"
                          : "glass-card text-slate-300 hover:border-slate-600 hover:text-white"
                      )
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div
          className={cn(
            "p-12 text-center",
            isLuxury
              ? "rounded-sm bg-white border border-[#C5A47E]/25"
              : "rounded-2xl glass-card"
          )}
        >
          <Layers className="h-10 w-10 text-slate-500 mx-auto mb-3" />
          <p
            className={cn(
              "font-medium",
              isLuxury ? "text-[#5A5552]" : "text-slate-300"
            )}
          >
            Bu kategoride henüz yayınlanmış referans bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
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
                  isLuxury
                    ? "rounded-sm bg-white border border-[#C5A47E]/25 hover:border-[#C5A47E]"
                    : isEditorial
                      ? "rounded-xl bg-[#121317] border border-zinc-800 hover:border-zinc-600"
                      : "rounded-2xl glass-card glass-card-hover"
                )}
              >
                {/* Unobstructed 16:10 Website Screenshot */}
                <div
                  className={cn(
                    "relative aspect-[16/10] w-full overflow-hidden border-b",
                    isLuxury
                      ? "border-[#C5A47E]/20 bg-[#F5ECE6]"
                      : "border-zinc-800/80 bg-[#070c18]"
                  )}
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {!isEditorial && !isLuxury && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b1120]/70 to-transparent" />
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {isLuxury ? (
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#A8865E] mb-2">
                        {item.category}
                      </p>
                    ) : isEditorial ? (
                      <p className="text-xs text-zinc-500 mb-2">
                        {item.category}
                      </p>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium border bg-[#00c6ff]/12 text-[#00c6ff] border-[#00c6ff]/30">
                          {item.category}
                        </span>
                        {item.featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium border bg-[#00e676]/12 text-[#00e676] border-[#00e676]/30">
                            <Sparkles className="h-3 w-3" />
                            Öne Çıkan
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <h3
                        className={cn(
                          "transition-colors",
                          isLuxury
                            ? "font-serif-luxury text-2xl font-normal text-[#141414] group-hover:text-[#A8865E]"
                            : isEditorial
                              ? "font-semibold text-lg text-white group-hover:text-zinc-300"
                              : "text-xl font-bold text-white group-hover:text-[#00c6ff]"
                        )}
                      >
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        className={cn(
                          "h-4 w-4 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                          isLuxury
                            ? "text-[#A8865E] group-hover:text-[#141414]"
                            : isEditorial
                              ? "text-zinc-500 group-hover:text-white"
                              : "text-slate-400 group-hover:text-[#00e676]"
                        )}
                      />
                    </div>
                    {!isEditorial && !isLuxury && item.clientName && (
                      <p className="mt-1 text-xs font-mono text-slate-400">
                        {item.clientName}
                      </p>
                    )}
                    <p
                      className={cn(
                        "mt-2.5 text-sm leading-relaxed line-clamp-2",
                        isLuxury ? "text-[#5A5552]" : "text-zinc-400"
                      )}
                    >
                      {item.shortDesc}
                    </p>
                  </div>

                  {!isEditorial && !isLuxury && (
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
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detail Modal with Sticky Action Footer */}
      {activeRef && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in"
          onClick={() => setActiveRef(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ref-modal-title"
        >
          <div
            className={cn(
              "relative w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border",
              isLuxury
                ? "rounded-sm bg-[#FAF6F3] border-[#C5A47E]/40 text-[#141414]"
                : isEditorial
                  ? "rounded-xl bg-[#121317] border-zinc-700"
                  : "rounded-2xl bg-[#111827] border-slate-700/80"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {!isEditorial && !isLuxury && (
              <div className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#00c6ff] to-[#00e676]" />
            )}
            <button
              type="button"
              onClick={() => setActiveRef(null)}
              className={cn(
                "absolute top-3.5 right-3.5 z-20 p-2 border transition-colors",
                isLuxury
                  ? "rounded-sm bg-white/90 text-[#141414] hover:bg-white border-[#C5A47E]/40"
                  : "rounded-xl bg-[#0b1120]/90 text-slate-300 hover:text-white border-slate-700"
              )}
              aria-label="Modalı kapat"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto">
              <div
                className={cn(
                  "relative aspect-[16/10] max-h-64 sm:max-h-72 w-full border-b",
                  isLuxury
                    ? "border-[#C5A47E]/25 bg-[#F5ECE6]"
                    : "border-slate-800 bg-[#070c18]"
                )}
              >
                <SafeImage
                  src={activeRef.imageUrl}
                  alt={activeRef.title}
                  fallbackLabel={activeRef.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-5 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={cn(
                      "px-3 py-1 text-xs font-medium border",
                      isLuxury
                        ? "rounded-sm bg-[#F5ECE6] text-[#A8865E] border-[#C5A47E]/40 uppercase tracking-wider"
                        : "rounded-lg bg-[#00c6ff]/15 text-[#00c6ff] border-[#00c6ff]/30"
                    )}
                  >
                    {activeRef.category}
                  </span>
                  {activeRef.clientName && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 text-xs px-3 py-1 border",
                        isLuxury
                          ? "rounded-sm bg-white text-[#5A5552] border-[#C5A47E]/30"
                          : "font-mono text-slate-300 bg-slate-900 rounded-lg border-slate-800"
                      )}
                    >
                      <Building2
                        className={cn(
                          "h-3.5 w-3.5",
                          isLuxury ? "text-[#A8865E]" : "text-[#00e676]"
                        )}
                      />
                      {activeRef.clientName}
                    </span>
                  )}
                </div>

                <div>
                  <h3
                    id="ref-modal-title"
                    className={cn(
                      isLuxury
                        ? "font-serif-luxury text-2xl sm:text-3xl font-normal text-[#141414]"
                        : "text-xl sm:text-2xl font-bold text-white"
                    )}
                  >
                    {activeRef.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-sm",
                      isLuxury ? "text-[#5A5552]" : "text-slate-300"
                    )}
                  >
                    {activeRef.shortDesc}
                  </p>
                </div>

                <div
                  className={cn(
                    "space-y-3 text-sm sm:text-base leading-relaxed whitespace-pre-line border-t pt-4",
                    isLuxury
                      ? "text-[#141414]/85 border-[#C5A47E]/25"
                      : "text-slate-300 border-slate-800"
                  )}
                >
                  {activeRef.fullDesc}
                </div>

                <div>
                  <h4
                    className={cn(
                      "text-xs uppercase tracking-wider mb-2.5",
                      isLuxury
                        ? "text-[#A8865E] tracking-[0.2em]"
                        : "font-mono text-slate-400"
                    )}
                  >
                    Kullanılan Teknolojiler
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {parseTechStack(activeRef.techStack).map((tech) => (
                      <span
                        key={tech}
                        className={cn(
                          "px-3 py-1.5 text-xs border",
                          isLuxury
                            ? "rounded-sm bg-white text-[#141414] border-[#C5A47E]/35"
                            : "rounded-lg font-mono bg-[#0b1120] text-[#00e676] border-slate-800"
                        )}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div
              className={cn(
                "shrink-0 flex flex-wrap items-center justify-end gap-3 px-5 sm:px-7 py-3.5 border-t",
                isLuxury
                  ? "border-[#C5A47E]/25 bg-[#F5ECE6]"
                  : "border-slate-800 bg-[#0d1424]/95"
              )}
            >
              <button
                type="button"
                onClick={() => setActiveRef(null)}
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors",
                  isLuxury
                    ? "rounded-sm bg-white text-[#141414] border border-[#C5A47E]/40 hover:border-[#141414]"
                    : "rounded-xl text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800"
                )}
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
                    isLuxury
                      ? "rounded-sm bg-[#141414] text-[#FAF6F3] hover:bg-[#141414]/90 text-xs uppercase tracking-[0.18em] py-2.5"
                      : isEditorial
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
