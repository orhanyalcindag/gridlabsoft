import { prisma, resolveDatasourceUrl } from "@/lib/prisma";

export type SiteThemeId =
  | "cyber-dark"
  | "engineering-craft"
  | "luxury-atelier";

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
    badge: "Tema 1 • Koyu Neon",
    description:
      "Elektrik mavisi ve siber yeşil neon gradyanlar, tech-grid doku ve etkileşimli stüdyo/terminal penceresi içeren koyu tema.",
    highlights: [
      "Neon mavi/yeşil gradyan butonlar ve aurora efektleri",
      "Stüdyo GIF, Kod Görünümü ve Canlı Metrikler sekmeli Hero",
      "Glassmorphism ve Bento Grid kart düzeni",
    ],
    swatches: ["#0b1120", "#111827", "#00c6ff", "#00e676"],
  },
  {
    id: "engineering-craft",
    name: "Elit Stüdyo (Sade & Kurumsal)",
    badge: "Tema 2 • Koyu Minimal",
    description:
      "Karmaşık kutular ve yapay zeka şablonu hissini kaldıran; geniş nefes alan boşluklar, net tipografi ve galeri düzeninde referans sunumuyla sade koyu tema.",
    highlights: [
      "Karmaşasız yüksek nefes alanlı Hero ve tek proje vitrini",
      "Kutusuz, ince çizgili editoryal Hizmetler, Süreç ve Haber listeleri",
      "Etiket kalabalığından arındırılmış galeri tipi referans kartları",
    ],
    swatches: ["#08090c", "#111318", "#ffffff", "#a1a1aa"],
  },
  {
    id: "luxury-atelier",
    name: "Sessiz Lüks Atölye (D&ARS Tarzı)",
    badge: "Tema 3 • Açık Krem & Altın",
    description:
      "D&ARS butik estetiğinden esinlenen; sıcak krem (#FAF6F3) zemin, ince şampanya altın (#C5A47E) çizgiler, Cormorant Garamond serif başlıklar ve ortalanmış logolu seçkin açık tema.",
    highlights: [
      "Sıcak krem (#FAF6F3 / #F5ECE6) ve antrasit (#141414) sessiz lüks paleti",
      "Cormorant Garamond serif başlıklar ve ortalanmış logolu butik üst menü",
      "Editoryal tam ekran Hero vitrini, güven şeridi ve marka hikayesi bölümü",
    ],
    swatches: ["#FAF6F3", "#F5ECE6", "#141414", "#C5A47E"],
  },
];

export function isValidThemeId(val: unknown): val is SiteThemeId {
  return (
    val === "cyber-dark" ||
    val === "engineering-craft" ||
    val === "luxury-atelier"
  );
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
