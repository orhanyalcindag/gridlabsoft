"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Search, ArrowRight, Newspaper } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import type { SiteThemeId } from "@/lib/theme";
import { cn, formatDateTR } from "@/lib/utils";

export interface NewsSummaryItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  coverImage: string | null;
  publishedAt: string | Date;
}

export function NewsExplorer({
  news,
  theme = "cyber-dark",
}: {
  news: NewsSummaryItem[];
  theme?: SiteThemeId;
}) {
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tümü");

  const categories = useMemo(() => {
    const base = ["Tümü", "Teknoloji", "Şirket Haberleri", "Sürüm Notları"];
    const extra = news.map((n) => n.category).filter((c) => !base.includes(c));
    return [...base, ...Array.from(new Set(extra))];
  }, [news]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return news.filter((item) => {
      const catOk =
        selectedCategory === "Tümü" || item.category === selectedCategory;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [news, query, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 text-sm font-medium border transition-all",
                isLuxury
                  ? "rounded-sm text-xs uppercase tracking-[0.14em]"
                  : isEditorial
                    ? "rounded-lg"
                    : "rounded-xl",
                selectedCategory === cat
                  ? isLuxury
                    ? "bg-[#141414] text-[#FAF6F3] border-[#141414]"
                    : isEditorial
                      ? "bg-white text-zinc-950 border-white font-semibold"
                      : "bg-gradient-to-r from-[#00c6ff] to-[#00e676] text-[#0b1120] border-transparent font-semibold"
                  : isLuxury
                    ? "bg-white text-[#5A5552] border-[#C5A47E]/30 hover:border-[#141414] hover:text-[#141414]"
                    : isEditorial
                      ? "bg-[#121317] text-zinc-300 border-zinc-800 hover:border-zinc-600 hover:text-white"
                      : "bg-[#111827]/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className={cn(
              "h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2",
              isLuxury ? "text-[#5A5552]" : "text-zinc-400"
            )}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Haberlerde ara..."
            className={cn(
              "w-full border pl-10 pr-4 py-2.5 text-sm focus:outline-none",
              isLuxury
                ? "rounded-sm bg-white border-[#C5A47E]/35 text-[#141414] placeholder:text-[#5A5552]/70 focus:border-[#141414]"
                : isEditorial
                  ? "rounded-lg bg-[#121317] border-zinc-800 text-white placeholder:text-zinc-500 focus:border-blue-500"
                  : "rounded-xl bg-[#111827]/90 border-slate-800 text-white placeholder:text-slate-500 focus:border-[#00c6ff]"
            )}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className={cn(
            "p-14 text-center",
            isLuxury
              ? "rounded-sm bg-white border border-[#C5A47E]/25"
              : isEditorial
                ? "rounded-xl bg-[#121317] border border-zinc-800"
                : "rounded-2xl glass-card"
          )}
        >
          <Newspaper className="h-10 w-10 text-zinc-500 mx-auto mb-3" />
          <p
            className={cn(
              "font-medium",
              isLuxury ? "text-[#5A5552]" : "text-zinc-300"
            )}
          >
            Arama kriterlerinize uygun haber bulunamadı.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={`/haberler/${item.slug}${theme !== "cyber-dark" ? `?previewTheme=${theme}` : ""}`}
              className={cn(
                "group overflow-hidden transition-all duration-300 flex flex-col",
                isLuxury
                  ? "rounded-sm bg-white border border-[#C5A47E]/25 hover:border-[#C5A47E]"
                  : isEditorial
                    ? "rounded-xl bg-[#121317] border border-zinc-800 hover:border-zinc-600"
                    : "rounded-2xl glass-card hover:border-[#00c6ff]/50 hover:-translate-y-1"
              )}
            >
              <div
                className={cn(
                  "aspect-video w-full overflow-hidden border-b",
                  isLuxury
                    ? "border-[#C5A47E]/20 bg-[#F5ECE6]"
                    : "border-zinc-800 bg-[#070c18]"
                )}
              >
                <SafeImage
                  src={item.coverImage}
                  alt={item.title}
                  fallbackLabel={item.category}
                  className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span
                      className={cn(
                        "px-2.5 py-1 border font-medium",
                        isLuxury
                          ? "rounded-sm bg-[#F5ECE6] text-[#A8865E] border-[#C5A47E]/30 uppercase tracking-wider text-[10px]"
                          : isEditorial
                            ? "rounded-md bg-blue-500/10 text-blue-400 border-blue-500/25"
                            : "rounded-md bg-[#00c6ff]/10 text-[#00c6ff] border-[#00c6ff]/25"
                      )}
                    >
                      {item.category}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 font-mono",
                        isLuxury ? "text-[#5A5552]" : "text-zinc-400"
                      )}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDateTR(item.publishedAt)}
                    </span>
                  </div>
                  <h2
                    className={cn(
                      "transition-colors line-clamp-2",
                      isLuxury
                        ? "font-serif-luxury text-xl font-normal text-[#141414] group-hover:text-[#A8865E]"
                        : isEditorial
                          ? "text-lg font-bold text-white group-hover:text-blue-400"
                          : "text-lg font-bold text-white group-hover:text-[#00c6ff]"
                    )}
                  >
                    {item.title}
                  </h2>
                  <p
                    className={cn(
                      "mt-2 text-sm line-clamp-3 leading-relaxed",
                      isLuxury ? "text-[#5A5552]" : "text-zinc-400"
                    )}
                  >
                    {item.summary}
                  </p>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 text-xs font-semibold pt-2 border-t",
                    isLuxury
                      ? "text-[#141414] border-[#C5A47E]/25 uppercase tracking-[0.14em]"
                      : isEditorial
                        ? "text-zinc-200 border-zinc-800/70"
                        : "text-[#00e676] border-zinc-800/70"
                  )}
                >
                  Devamını Oku
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
