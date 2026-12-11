import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ToastProvider";
import { BrandProvider } from "@/components/BrandProvider";
import { getBrandOverrides } from "@/lib/brand";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gridlabsoft.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GridLab Software | Modern Web Yazılım ve SaaS Mühendisliği",
    template: "%s | GridLab Software",
  },
  description:
    "GridLab Software (gridlabsoft.com) — Yüksek performanslı özel web yazılım, kurumsal web tasarım, SaaS & API geliştirme ve SEO optimizasyonu çözümleri.",
  icons: {
    icon: "/brand/icon.webp",
    apple: "/brand/icon.webp",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteUrl,
    siteName: "GridLab Software",
    title: "GridLab Software | Modern Web Yazılım ve SaaS Mühendisliği",
    description:
      "Yüksek performanslı özel web yazılım, kurumsal web tasarım ve ölçeklenebilir SaaS platformları.",
    images: [
      {
        url: "/brand/logo.webp",
        width: 1200,
        height: 630,
        alt: "GridLab Software",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const brandOverrides = getBrandOverrides();

  return (
    <html
      lang="tr"
      className={`${inter.variable} ${jetbrainsMono.variable} ${cormorant.variable} ${plusJakarta.variable} dark`}
    >
      <body className="min-h-screen bg-[#0b1120] text-[#cbd5e1] antialiased selection:bg-[#00c6ff]/30 selection:text-white">
        <BrandProvider overrides={brandOverrides}>
          <ToastProvider>{children}</ToastProvider>
        </BrandProvider>
      </body>
    </html>
  );
}
