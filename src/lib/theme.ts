import { prisma, resolveDatasourceUrl } from "@/lib/prisma";

export type SiteThemeId = "cyber-dark" | "engineering-craft";

export const DEFAULT_THEME_ID: SiteThemeId = "cyber-dark";

export interface ThemeDefinition {
  id: SiteThemeId;
  name: string;
  badge: string;
  description: string;
  highlights: string[];
  swatches: string[];
}

export const SITE_THEMES: ThemeDefinition[] = [
  {
    id: "cyber-dark",
    name: "Koyu Teknoloji (Varsayılan)",
    badge: "Tema 1 • Mevcut",
    description:
      "Elektrik mavisi ve siber yeşil neon gradyanlar, tech-grid doku ve etkileşimli terminal/stüdyo penceresi içeren mevcut koyu tema.",
    highlights: [
      "Neon mavi/yeşil gradyan butonlar ve aurora efektleri",
      "Stüdyo GIF, Kod Görünümü ve Canlı Metrikler sekmeli Hero",
      "Glassmorphism ve Bento Grid kart düzeni",
    ],
    swatches: ["#0b1120", "#111827", "#00c6ff", "#00e676"],
  },
  {
    id: "engineering-craft",
    name: "Kurumsal Mühendislik (Sade & Özgün)",
    badge: "Tema 2 • AI Algısı Yok",
    description:
      "Neon ışımaları, gradyan metinleri ve şablon AI görünümünü tamamen kaldıran; mat grafit zemin, İsviçre tipografisi ve gerçek müşteri proje vitrinine odaklanan kurumsal yazılım ajansı teması.",
    highlights: [
      "Mat grafit zemin (#09090b), net 1px kenarlıklar ve sıfır neon/aurora efekti",
      "Yüksek kontrastlı beyaz/kobalt CTA butonları ve sade başlık tipografisi",
      "Hero'da terminal yerine doğrudan canlı müşteri projeleri önizleme vitrini",
    ],
    swatches: ["#09090b", "#121317", "#fafafa", "#3b82f6"],
  },
];

export function isValidThemeId(val: unknown): val is SiteThemeId {
  return val === "cyber-dark" || val === "engineering-craft";
}

export function resolvePreviewTheme(
  previewParam: string | string[] | undefined,
  activeTheme: SiteThemeId
): SiteThemeId {
  const raw = Array.isArray(previewParam) ? previewParam[0] : previewParam;
  if (isValidThemeId(raw)) {
    return raw;
  }
  return activeTheme;
}

export async function getActiveTheme(): Promise<SiteThemeId> {
  if (!resolveDatasourceUrl()) {
    return DEFAULT_THEME_ID;
  }
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: "activeTheme" },
      select: { value: true },
    });
    if (setting && isValidThemeId(setting.value)) {
      return setting.value;
    }
  } catch {
    // Table may not exist yet or DB temporarily unreachable
  }
  return DEFAULT_THEME_ID;
}
