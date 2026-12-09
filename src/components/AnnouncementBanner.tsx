"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone, X } from "lucide-react";
import { getAnnouncementMeta } from "@/lib/utils";
import type { SiteThemeId } from "@/lib/theme";

interface BannerAnnouncement {
  id: string;
  title: string;
  type: string;
}

export function AnnouncementBanner({
  announcement,
  theme = "cyber-dark",
}: {
  announcement: BannerAnnouncement | null;
  theme?: SiteThemeId;
}) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!announcement) return;
    try {
      const hidden = sessionStorage.getItem(`dismissed-banner-${announcement.id}`);
      if (hidden === "1") {
        setDismissed(true);
      }
    } catch {
      // ignore storage errors
    }
  }, [announcement]);

  if (!announcement || dismissed) return null;

  const meta = getAnnouncementMeta(announcement.type);
  const isEditorial = theme === "engineering-craft";

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDismissed(true);
    try {
      sessionStorage.setItem(`dismissed-banner-${announcement.id}`, "1");
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={
        isEditorial
          ? "relative z-50 bg-[#121317] border-b border-zinc-800"
          : "relative z-50 bg-[#080d1a] border-b border-[#00c6ff]/30"
      }
    >
      {!isEditorial && (
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#00c6ff]/60 to-[#00e676]/60" />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <Link
          href={
            isEditorial
              ? "/duyurular?previewTheme=engineering-craft"
              : "/duyurular"
          }
          className="flex-1 flex items-center justify-center gap-2.5 text-xs sm:text-sm text-zinc-200 hover:text-white transition-colors min-w-0"
        >
          <span
            className={
              isEditorial
                ? "hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-zinc-800 text-zinc-200 border border-zinc-700"
                : `hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${meta.badgeClass}`
            }
          >
            <Megaphone className="h-3 w-3" />
            {meta.label}
          </span>
          <span className="truncate font-medium">{announcement.title}</span>
          <span
            className={
              isEditorial
                ? "inline-flex items-center gap-1 text-blue-400 font-medium shrink-0"
                : "inline-flex items-center gap-1 text-[#00c6ff] font-medium shrink-0"
            }
          >
            Detay
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors shrink-0"
          aria-label="Duyuru bandını kapat"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
