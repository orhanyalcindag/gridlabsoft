"use client";

import React from "react";
import { Share2 } from "lucide-react";
import { useToast } from "@/components/ToastProvider";

export function ShareButton({ title }: { title: string }) {
  const { showToast } = useToast();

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
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900 border border-slate-800 text-slate-200 hover:border-[#00c6ff]/50 hover:text-white transition-colors"
    >
      <Share2 className="h-3.5 w-3.5 text-[#00c6ff]" />
      Paylaş
    </button>
  );
}
