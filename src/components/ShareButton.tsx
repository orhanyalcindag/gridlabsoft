"use client";

import React from "react";
import { Share2 } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

import type { SiteThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ShareButton({
  title,
  theme = "cyber-dark",
}: {
  title: string;
  theme?: SiteThemeId;
}) {
  const { showToast } = useToast();
  const isLuxury = theme === "luxury-atelier";

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or unsupported; fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Haber bağlantısı panoya kopyalandı.", "success");
    } catch {
      showToast("Bağlantı kopyalanamadı.", "error");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={cn(
        "inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border transition-colors",
        isLuxury
          ? "rounded-sm bg-white border-[#C5A47E]/40 text-[#141414] hover:border-[#141414]"
          : "rounded-xl bg-slate-900 border-slate-800 text-slate-200 hover:border-[#00c6ff]/50 hover:text-white"
      )}
    >
      <Share2
        className={cn("h-3.5 w-3.5", isLuxury ? "text-[#A8865E]" : "text-[#00c6ff]")}
      />
      Paylaş
    </button>
  );
}
