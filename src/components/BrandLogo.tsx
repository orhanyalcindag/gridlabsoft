"use client";

import React, { useId } from "react";
import Link from "next/link";
import { useBrandOverrides } from "@/components/BrandProvider";
import type { SiteThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  theme?: SiteThemeId;
  className?: string;
}

export function BrandLogo({
  href = "/",
  size = "md",
  showText = true,
  theme = "cyber-dark",
  className,
}: BrandLogoProps) {
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";
  const { logoPath, iconPath } = useBrandOverrides();
  const uid = useId().replace(/:/g, "");
  const gradId = `gridlab-grad-${uid}`;
  const glowId = `gridlab-glow-${uid}`;

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const subSizes = {
    sm: "text-[8px] tracking-[0.28em]",
    md: "text-[9px] tracking-[0.34em]",
    lg: "text-[10px] tracking-[0.38em]",
  };

  // Eğer /public/logo.png dosyası mevcutsa tam logoyu göster
  if (logoPath && showText) {
    const content = (
      <img
        src={logoPath}
        alt="GridLab Software"
        className={cn(
          size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10",
          "w-auto object-contain",
          className
        )}
      />
    );
    return href ? (
      <Link href={href} className="inline-flex items-center">
        {content}
      </Link>
    ) : (
      content
    );
  }

  const content = (
    <span className={cn("inline-flex items-center gap-3 select-none group", className)}>
      {iconPath ? (
        <img
          src={iconPath}
          alt="GridLab İkon"
          className={cn(iconSizes[size], "object-contain")}
        />
      ) : (
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(
            iconSizes[size],
            "shrink-0 transition-transform duration-300 group-hover:scale-105"
          )}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="6" y1="32" x2="58" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isLuxury ? "#141414" : isEditorial ? "#e4e4e7" : "#00c6ff"} />
              <stop offset="55%" stopColor={isLuxury ? "#A8865E" : isEditorial ? "#93c5fd" : "#00d8b6"} />
              <stop offset="100%" stopColor={isLuxury ? "#C5A47E" : isEditorial ? "#3b82f6" : "#00e676"} />
            </linearGradient>
            {!isEditorial && !isLuxury && (
              <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            )}
          </defs>

          {/* Outer Hexagon */}
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
            fill={isLuxury ? "#FAF6F3" : isEditorial ? "#09090b" : "#0b1120"}
            fillOpacity={isEditorial || isLuxury ? "1" : "0.85"}
            filter={isEditorial || isLuxury ? undefined : `url(#${glowId})`}
          />

          {/* Network mesh lines & center spine */}
          <g stroke={`url(#${gradId})`} strokeOpacity="0.65" strokeWidth="1.15">
            <line x1="32" y1="4" x2="32" y2="60" />
            <line x1="8" y1="18" x2="21" y2="25" />
            <line x1="56" y1="18" x2="43" y2="25" />
            <line x1="8" y1="46" x2="21" y2="39" />
            <line x1="56" y1="46" x2="43" y2="39" />
            <line x1="32" y1="4" x2="47" y2="19" />
            <line x1="32" y1="4" x2="17" y2="19" />
            <line x1="32" y1="60" x2="47" y2="45" />
            <line x1="32" y1="60" x2="17" y2="45" />
            <line x1="56" y1="32" x2="44" y2="32" />
            <line x1="8" y1="32" x2="20" y2="32" />
          </g>

          {/* Network nodes */}
          <g fill={`url(#${gradId})`}>
            <circle cx="32" cy="4" r="2.2" />
            <circle cx="56" cy="18" r="2" />
            <circle cx="56" cy="46" r="2" />
            <circle cx="32" cy="60" r="2.2" />
            <circle cx="8" cy="46" r="2" />
            <circle cx="8" cy="18" r="2" />
            <circle cx="47" cy="19" r="1.7" />
            <circle cx="17" cy="19" r="1.7" />
            <circle cx="47" cy="45" r="1.7" />
            <circle cx="17" cy="45" r="1.7" />
            <circle cx="56" cy="32" r="1.7" />
            <circle cx="8" cy="32" r="1.7" />
          </g>

          {/* Left Code Bracket < */}
          <path
            d="M29 19L16 32L29 45L29 38.5L22.5 32L29 25.5Z"
            fill={isLuxury ? "#FAF6F3" : isEditorial ? "#09090b" : "#0b1120"}
            stroke={isLuxury ? "#141414" : isEditorial ? "#fafafa" : "#00c6ff"}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Right Code / Lab Angle > */}
          <path
            d="M35 24H49L35 45V38L42.5 29H35Z"
            fill={isLuxury ? "#FAF6F3" : isEditorial ? "#09090b" : "#0b1120"}
            stroke={isLuxury ? "#A8865E" : isEditorial ? "#3b82f6" : "#00e676"}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              isLuxury
                ? "font-serif-luxury font-semibold tracking-[0.06em]"
                : "font-bold tracking-tight",
              titleSizes[size]
            )}
          >
            <span className={isLuxury ? "text-[#141414]" : "text-white"}>
              Grid
            </span>
            <span
              className={
                isLuxury
                  ? "text-[#A8865E]"
                  : isEditorial
                    ? "text-blue-400"
                    : "text-brand-gradient"
              }
            >
              Lab
            </span>
          </span>
          <span
            className={cn(
              "mt-1 font-medium uppercase",
              isLuxury
                ? "text-[#5A5552]"
                : isEditorial
                  ? "text-zinc-500"
                  : "text-slate-400",
              subSizes[size]
            )}
          >
            SOFTWARE
          </span>
        </span>
      )}
    </span>
  );

  return href ? (
    <Link href={href} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  ) : (
    content
  );
}
