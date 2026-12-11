import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Globe,
  Cpu,
  Gauge,
  Compass,
  PenTool,
  Terminal,
  Rocket,
  Pin,
  Newspaper,
  Megaphone,
  Calendar,
  Sparkles,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { prisma, resolveDatasourceUrl } from "@/lib/prisma";
import {
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_NEWS,
  DEFAULT_REFERENCES,
} from "@/lib/default-content";
import { getActiveTheme, resolvePreviewTheme } from "@/lib/theme";
import { PublicShell } from "@/components/PublicShell";
import { HeroTerminalCard } from "@/components/HeroTerminalCard";
import { ReferenceShowcase } from "@/components/ReferenceShowcase";
import { ContactSection } from "@/components/ContactSection";
import { SafeImage } from "@/components/SafeImage";
import { EngineeringCraftHome } from "@/components/themes/EngineeringCraftHome";
import { LuxuryAtelierHome } from "@/components/themes/LuxuryAtelierHome";
import { formatDateTR, getAnnouncementMeta } from "@/lib/utils";

export const dynamic = "force-dynamic";

const TECH_STACK_BADGES = [
  "Next.js 15",
  "TypeScript",
  "React 19",
  "Tailwind CSS",
  "Prisma ORM",
  "PostgreSQL",
  "Edge Cloud",
  "REST & GraphQL",
];

const SERVICES = [
  {
    index: "01",
    icon: Code2,
    title: "Özel Web Yazılım",
    desc: "İş süreçlerinize özel geliştirilen, yüksek güvenlikli, modüler ve uzun ömürlü TypeScript & Next.js uygulamaları.",
    tag: "Full-Stack",
    points: ["React Server Components", "Rol Bazlı Yetki (RBAC)", "Temiz Mimari"],
    accent: "text-[#00c6ff]",
    glow: "from-[#00c6ff]/15 via-transparent to-transparent",
    featured: true,
  },
  {
    index: "02",
    icon: Globe,
    title: "Kurumsal Web Tasarım",
    desc: "Marka kimliğinizi dijitalde ayrıştıran, karanlık/aydınlık tema destekli, erişilebilir ve dönüşüm odaklı arayüzler.",
    tag: "UI / UX",
    points: ["Tasarım Sistemi", "Mikro Etkileşimler", "WCAG Uyumlu"],
    accent: "text-[#00e676]",
    glow: "from-[#00e676]/15 via-transparent to-transparent",
    featured: false,
  },
  {
    index: "03",
    icon: Cpu,
    title: "SaaS & API Geliştirme",
    desc: "Çok kiracılı (multi-tenant) SaaS ürünleri, güvenli API geçitleri, abonelik ve üçüncü parti sistem entegrasyonları.",
    tag: "Cloud & API",
    points: ["Multi-Tenant Altyapı", "Webhook & Ödeme", "Yüksek Ölçek"],
    accent: "text-[#00c6ff]",
    glow: "from-[#00c6ff]/15 via-transparent to-transparent",
    featured: false,
  },
  {
    index: "04",
    icon: Gauge,
    title: "Performans & SEO Optimizasyonu",
    desc: "Core Web Vitals 100/100 hedefi, teknik SEO yapılandırması, edge önbellekleme ve sıfır kesinti optimizasyonu.",
    tag: "Core Vitals",
    points: ["<40ms TTFB", "Semantik Şema", "Otomatik İzleme"],
    accent: "text-[#00e676]",
    glow: "from-[#00e676]/15 via-transparent to-transparent",
    featured: true,
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: Compass,
    title: "Keşif & Analiz",
    deliverable: "Teknik Yol Haritası",
    desc: "İş hedeflerinizi, kullanıcı beklentilerini ve teknik gereksinimleri analiz ederek net kapsam oluşturuyoruz.",
  },
  {
    step: "02",
    icon: PenTool,
    title: "Tasarım & Prototip",
    deliverable: "Etkileşimli UI Sistemi",
    desc: "Modern tasarım sistemi, karanlık/aydınlık bileşenler ve tıklanabilir prototiplerle ürün deneyimini netleştiriyoruz.",
  },
  {
    step: "03",
    icon: Terminal,
    title: "Geliştirme & Test",
    deliverable: "CI/CD & Kalite Kapısı",
    desc: "Tip güvenli kod, entegrasyon testleri, güvenlik taramaları ve performans ölçümleriyle sprint bazlı ilerliyoruz.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Yayın & Destek",
    deliverable: "7/24 SLA & İzleme",
    desc: "Sıfır kesintiyle canlıya alma, telemetri panelleri, teknik dokümantasyon ve sürekli bakım desteği sunuyoruz.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ previewTheme?: string }>;
}) {
  const params = await searchParams;
  const activeTheme = await getActiveTheme();
  const theme = resolvePreviewTheme(params?.previewTheme, activeTheme);
  const isPreview = Boolean(params?.previewTheme && params.previewTheme === theme);
  const now = new Date();

  let references: {
    id: string;
    title: string;
    slug: string;
    category: string;
    clientName: string | null;
    shortDesc: string;
    fullDesc: string;
    techStack: string;
    imageUrl: string | null;
    liveUrl: string | null;
    featured: boolean;
  }[] = DEFAULT_REFERENCES;
  let latestNews: {
    id: string;
    title: string;
    slug: string;
    category: string;
    summary: string;
    coverImage: string | null;
    publishedAt: Date;
  }[] = DEFAULT_NEWS;
  let announcements: {
    id: string;
    title: string;
    content: string;
    type: string;
    isPinned: boolean;
    createdAt: Date;
  }[] = DEFAULT_ANNOUNCEMENTS;

  if (resolveDatasourceUrl()) {
    try {
      const [dbRefs, dbNews, dbAnns] = await Promise.all([
        prisma.reference.findMany({
          where: { published: true },
          orderBy: [{ order: "asc" }, { featured: "desc" }, { createdAt: "desc" }],
        }),
        prisma.news.findMany({
          where: { published: true },
          orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
          take: 3,
        }),
        prisma.announcement.findMany({
          where: {
            published: true,
            OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
          },
          orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }],
          take: 4,
        }),
      ]);
      if (dbRefs.length > 0) references = dbRefs;
      if (dbNews.length > 0) latestNews = dbNews;
      if (dbAnns.length > 0) announcements = dbAnns;
    } catch (err) {
      console.error("HomePage DB query error (using default content):", err);
    }
  }

  if (theme === "luxury-atelier") {
    return (
      <PublicShell themeOverride={theme} isPreview={isPreview}>
        <LuxuryAtelierHome
          references={references}
          latestNews={latestNews}
          announcements={announcements}
        />
      </PublicShell>
    );
  }

  if (theme === "engineering-craft") {
    return (
      <PublicShell themeOverride={theme} isPreview={isPreview}>
        <EngineeringCraftHome
          references={references}
          latestNews={latestNews}
          announcements={announcements}
        />
      </PublicShell>
    );
  }

  return (
    <PublicShell themeOverride={theme} isPreview={isPreview}>
      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-24">
        {/* Animated Aurora Neon Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-[12%] h-[28rem] w-[28rem] rounded-full bg-[#00c6ff]/18 blur-[140px] animate-aurora"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-[8%] h-[26rem] w-[26rem] rounded-full bg-[#00e676]/14 blur-[150px] animate-aurora"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-700/70 to-transparent"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-[#00c6ff]/30 text-xs font-mono text-slate-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e676] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e676]" />
                </span>
                <span>gridlabsoft.com</span>
                <span className="text-slate-600">•</span>
                <span className="text-[#00c6ff]">Yeni Nesil Yazılım Stüdyosu</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.09]">
                Dijital Ürünlerinizi{" "}
                <span className="text-brand-shimmer">
                  Yüksek Performanslı
                </span>{" "}
                Yazılımla İnşa Edin
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                GridLab Software; modern kurumlar ve iddialı girişimler için
                ölçeklenebilir web uygulamaları, SaaS platformları ve ultra hızlı
                kurumsal web deneyimleri geliştirir.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#referanslar"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:brightness-105 shadow-neon-blue transition-all"
                >
                  Projelerimizi İncele
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="#iletisim"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white glass-card hover:border-[#00c6ff]/60 transition-all"
                >
                  <Sparkles className="h-4 w-4 text-[#00e676]" />
                  İletişime Geç
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-800/80 max-w-lg">
                <div className="rounded-xl bg-[#0d1424]/70 border border-slate-800/80 px-3.5 py-2.5">
                  <div className="text-xl sm:text-2xl font-bold text-white font-mono">
                    100<span className="text-[#00e676]">/100</span>
                  </div>
                  <div className="text-[11px] text-slate-400">Lighthouse</div>
                </div>
                <div className="rounded-xl bg-[#0d1424]/70 border border-slate-800/80 px-3.5 py-2.5">
                  <div className="text-xl sm:text-2xl font-bold text-white font-mono">
                    &lt;40<span className="text-[#00c6ff]">ms</span>
                  </div>
                  <div className="text-[11px] text-slate-400">Edge TTFB</div>
                </div>
                <div className="rounded-xl bg-[#0d1424]/70 border border-slate-800/80 px-3.5 py-2.5">
                  <div className="text-xl sm:text-2xl font-bold text-white font-mono">
                    %99.9
                  </div>
                  <div className="text-[11px] text-slate-400">Uptime SLA</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroTerminalCard />
            </div>
          </div>

          {/* Tech Stack Strip */}
          <div className="mt-14 pt-8 border-t border-slate-800/70 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500">
              Modern Teknoloji Yığını
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {TECH_STACK_BADGES.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-300 bg-[#0d1424]/80 border border-slate-800/90 hover:border-[#00c6ff]/40 hover:text-white transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HİZMETLER (BENTO GRID) */}
      <section id="hizmetler" className="py-20 sm:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00c6ff]">
                <Layers className="h-3.5 w-3.5" />
                Uzmanlık Alanlarımız
              </span>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Uçtan Uca Mühendislik Hizmetleri
              </h2>
              <p className="mt-3 text-slate-400">
                Tasarım sisteminden veritabanı mimarisine, güvenlikten edge
                dağıtıma kadar tüm katmanları tek çatı altında üretiyoruz.
              </p>
            </div>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00e676] hover:text-[#00c6ff] transition-colors shrink-0"
            >
              Projeniz İçin Teklif Alın
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className={`group relative rounded-2xl glass-card glass-card-hover p-7 overflow-hidden ${
                    service.featured ? "md:col-span-7" : "md:col-span-5"
                  }`}
                >
                  {/* Subtle Corner Gradient Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${service.glow} opacity-60 group-hover:opacity-100 transition-opacity`}
                  />

                  <div className="relative flex flex-col justify-between h-full space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-xl bg-[#090f1d] border border-slate-700/80 flex items-center justify-center group-hover:border-[#00c6ff]/50 transition-colors shadow-inner">
                            <Icon className={`h-6 w-6 ${service.accent}`} />
                          </div>
                          <span className="text-xs font-mono text-slate-500">
                            /{service.index}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-slate-900/90 text-slate-300 border border-slate-800">
                          {service.tag}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#00c6ff] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-300/90 leading-relaxed max-w-xl">
                        {service.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/70">
                      {service.points.map((pt) => (
                        <span
                          key={pt}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#090f1d]/90 text-slate-300 border border-slate-800/90"
                        >
                          <CheckCircle2 className="h-3 w-3 text-[#00e676]" />
                          {pt}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REFERANSLAR */}
      <section
        id="referanslar"
        className="py-20 sm:py-24 border-t border-slate-800/70 bg-[#080d1a]/65 relative"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-3/4 bg-gradient-to-b from-[#00c6ff]/6 to-transparent blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#00e676]">
                // Seçkin Portföy
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Referanslarımız & Projeler
              </h2>
              <p className="mt-3 text-slate-400 max-w-2xl">
                Farklı sektörlerdeki iş ortaklarımız için hayata geçirdiğimiz
                yüksek performanslı web ve SaaS projelerini inceleyin.
              </p>
            </div>
          </div>

          <ReferenceShowcase references={references} />
        </div>
      </section>

      {/* SON HABERLER & GÜNCEL DUYURULAR */}
      <section id="icerikler" className="py-20 sm:py-24 border-t border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Haberler (Left 7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#00c6ff]">
                    // Blog & Teknoloji
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    Son Haberler
                  </h2>
                </div>
                <Link
                  href="/haberler"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00c6ff] hover:text-[#00e676] transition-colors"
                >
                  Tüm Haberler
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {latestNews.length === 0 ? (
                <div className="rounded-2xl glass-card p-8 text-center text-slate-400">
                  Henüz yayınlanmış haber bulunmuyor.
                </div>
              ) : (
                <div className="space-y-4">
                  {latestNews.map((item) => (
                    <Link
                      key={item.id}
                      href={`/haberler/${item.slug}`}
                      className="group block rounded-2xl glass-card glass-card-hover p-4 sm:p-5"
                    >
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="sm:w-48 h-36 sm:h-32 rounded-xl overflow-hidden shrink-0 border border-slate-800">
                          <SafeImage
                            src={item.coverImage}
                            alt={item.title}
                            fallbackLabel={item.category}
                            className="h-full w-full group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2.5 text-xs mb-2">
                              <span className="px-2.5 py-0.5 rounded-md bg-[#00c6ff]/12 text-[#00c6ff] border border-[#00c6ff]/25 font-medium">
                                {item.category}
                              </span>
                              <span className="inline-flex items-center gap-1 text-slate-400 font-mono">
                                <Calendar className="h-3 w-3" />
                                {formatDateTR(item.publishedAt)}
                              </span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00c6ff] transition-colors line-clamp-2">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm text-slate-400 line-clamp-2 leading-relaxed">
                              {item.summary}
                            </p>
                          </div>
                          <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#00e676]">
                            Yazıyı Oku
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Duyurular (Right 5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#00e676]">
                    // Güncel Akış
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    Duyurular
                  </h2>
                </div>
                <Link
                  href="/duyurular"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00e676] hover:text-[#00c6ff] transition-colors"
                >
                  Tüm Duyurular
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {announcements.length === 0 ? (
                <div className="rounded-2xl glass-card p-8 text-center text-slate-400">
                  Aktif duyuru bulunmuyor.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {announcements.map((ann) => {
                    const meta = getAnnouncementMeta(ann.type);
                    return (
                      <Link
                        key={ann.id}
                        href="/duyurular"
                        className="block rounded-2xl glass-card glass-card-hover p-5"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${meta.badgeClass}`}
                          >
                            <Megaphone className="h-3 w-3" />
                            {meta.label}
                          </span>
                          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                            {ann.isPinned && (
                              <span className="inline-flex items-center gap-1 text-[#00e676]">
                                <Pin className="h-3 w-3" />
                                Sabitlenmiş
                              </span>
                            )}
                            <span>{formatDateTR(ann.createdAt)}</span>
                          </div>
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-white">
                          {ann.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-400 line-clamp-2 leading-relaxed">
                          {ann.content}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              )}

              <div className="rounded-2xl bg-gradient-to-r from-[#00c6ff]/12 via-[#111827] to-[#00e676]/12 border border-slate-700/80 p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-[#090f1d] border border-slate-800 flex items-center justify-center shrink-0">
                    <Newspaper className="h-4 w-4 text-[#00c6ff]" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Tüm teknik bülten ve sürüm notlarını takip edin.
                  </p>
                </div>
                <Link
                  href="/haberler"
                  className="text-xs font-mono font-semibold text-white px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-[#00c6ff] transition-colors shrink-0"
                >
                  Arşiv
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÇALIŞMA SÜRECİ (CONNECTED PIPELINE) */}
      <section
        id="surec"
        className="py-20 sm:py-24 border-t border-slate-800/70 bg-[#080d1a]/65"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00c6ff]">
              // Metodoloji
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Şeffaf Çalışma Sürecimiz
            </h2>
            <p className="mt-3 text-slate-400">
              İlk fikirden canlı ortama kadar her adımı ölçülebilir hedeflerle
              yönetiyoruz.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Connector */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#00c6ff]/50 via-[#2ce8b5]/50 to-[#00e676]/50"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-2xl glass-card glass-card-hover p-6 flex flex-col justify-between space-y-5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="relative z-10 h-11 w-11 rounded-xl bg-[#090f1d] border border-[#00c6ff]/35 flex items-center justify-center shadow-neon-blue">
                          <Icon className="h-5 w-5 text-[#00c6ff]" />
                        </div>
                        <span className="text-2xl font-bold font-mono text-brand-gradient">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-800/70">
                      <span className="inline-block text-[11px] font-mono text-[#00e676] bg-[#00e676]/10 border border-[#00e676]/25 px-2.5 py-1 rounded-md">
                        Çıktı: {item.deliverable}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim" className="py-20 sm:py-24 border-t border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#00e676]">
              // Projenizi Başlatalım
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Bizimle İletişime Geçin
            </h2>
            <p className="mt-3 text-slate-400">
              Yeni bir ürün fikri, kurumsal dönüşüm veya teknik danışmanlık
              için mesaj bırakın.
            </p>
          </div>

          <ContactSection />
        </div>
      </section>
    </PublicShell>
  );
}
