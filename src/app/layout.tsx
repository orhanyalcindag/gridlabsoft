import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ToastProvider";
import { BrandProvider } from "@/components/BrandProvider";
import { getBrandOverrides } from "@/lib/brand";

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
    <html lang="tr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#0b1120] text-[#cbd5e1] antialiased selection:bg-[#00c6ff]/30 selection:text-white">
        <BrandProvider overrides={brandOverrides}>
          <ToastProvider>{children}</ToastProvider>
        </BrandProvider>
      </body>
    </html>
  );
}
