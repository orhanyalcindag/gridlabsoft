"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { cn, parseTechStack } from "@/lib/utils";
import type { ReferenceItem } from "@/components/ReferenceShowcase";

export function HeroEditorialPanel({
  references,
}: {
  references: ReferenceItem[];
}) {
  const showcaseList = references.slice(0, 4);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = showcaseList[selectedIndex] ?? showcaseList[0];

  if (!current) {
    return null;
  }

  const stack = parseTechStack(current.techStack);

  return (
    <div className="rounded-xl bg-[#121317] border border-zinc-800 overflow-hidden shadow-2xl">
      {/* Top Bar: Selected Client Switcher */}
      <div className="px-4 py-3 border-b border-zinc-800 bg-[#0d0e12] flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-zinc-400 shrink-0">
          Seçili Teslimatlar
        </span>
        <div className="flex items-center gap-1 overflow-x-auto">
          {showcaseList.map((refItem, idx) => (
            <button
              key={refItem.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors",
                selectedIndex === idx
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {refItem.title.split("—")[0].split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Real Project Screenshot */}
      <div className="relative aspect-[16/10] w-full bg-[#09090b] border-b border-zinc-800 overflow-hidden">
        <SafeImage
          src={current.imageUrl}
          alt={current.title}
          fallbackLabel={current.title}
          className="h-full w-full object-cover object-top"
        />
      </div>

      {/* Project Summary Footer */}
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-1">
              <span className="inline-flex items-center gap-1 text-blue-400 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {current.category}
              </span>
              {current.clientName && (
                <>
                  <span className="text-zinc-700">•</span>
                  <span className="truncate">{current.clientName}</span>
                </>
              )}
            </div>
            <h3 className="text-base font-semibold text-white truncate">
              {current.title}
            </h3>
          </div>

          {current.liveUrl && (
            <a
              href={current.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:text-white transition-colors shrink-0"
            >
              Canlı Site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
          {current.shortDesc}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#09090b] text-zinc-400 border border-zinc-800"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
