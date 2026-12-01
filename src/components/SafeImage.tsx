"use client";

import React, { useState } from "react";
import { Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className,
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1120] border border-slate-800/80 text-slate-400 p-4 text-center",
          className
        )}
      >
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#00c6ff]/20 to-[#00e676]/20 border border-slate-700/80 flex items-center justify-center mb-2">
          <Code2 className="h-5 w-5 text-[#00c6ff]" />
        </div>
        <span className="text-xs font-mono text-slate-400 line-clamp-1">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={cn("object-cover", className)}
    />
  );
}
