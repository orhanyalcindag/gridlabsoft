"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone, X } from "lucide-react";
import { getAnnouncementMeta } from "@/lib/utils";

interface BannerAnnouncement {
  id: string;
  title: string;
  type: string;
}

export function AnnouncementBanner({
  announcement,
}: {
  announcement: BannerAnnouncement | null;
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
    <div className="relative z-50 bg-[#080d1a] border-b border-[#00c6ff]/30">
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#00c6ff]/60 to-[#00e676]/60" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <Link
          href="/duyurular"
          className="flex-1 flex items-center justify-center gap-2.5 text-xs sm:text-sm text-slate-200 hover:text-white transition-colors min-w-0"
        >
          <span
            className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${meta.badgeClass}`}
          >
            <Megaphone className="h-3 w-3" />
            {meta.label}
          </span>
          <span className="truncate font-medium">{announcement.title}</span>
          <span className="inline-flex items-center gap-1 text-[#00c6ff] font-medium shrink-0">
            Detay
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors shrink-0"
          aria-label="Duyuru bandını kapat"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
