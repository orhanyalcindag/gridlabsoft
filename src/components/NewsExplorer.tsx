"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Search, ArrowRight, Newspaper } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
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

export function NewsExplorer({ news }: { news: NewsSummaryItem[] }) {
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
                "px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                selectedCategory === cat
                  ? "bg-gradient-to-r from-[#00c6ff] to-[#00e676] text-[#0b1120] border-transparent font-semibold"
                  : "bg-[#111827]/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Haberlerde ara..."
            className="w-full rounded-xl bg-[#111827]/90 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl glass-card p-14 text-center">
          <Newspaper className="h-10 w-10 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">
            Arama kriterlerinize uygun haber bulunamadı.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={`/haberler/${item.slug}`}
              className="group rounded-2xl glass-card overflow-hidden hover:border-[#00c6ff]/50 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="h-48 w-full overflow-hidden border-b border-slate-800">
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
                    <span className="px-2.5 py-1 rounded-md bg-[#00c6ff]/10 text-[#00c6ff] border border-[#00c6ff]/25 font-medium">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400 font-mono">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDateTR(item.publishedAt)}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-[#00c6ff] transition-colors line-clamp-2">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00e676] pt-2 border-t border-slate-800/70">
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
