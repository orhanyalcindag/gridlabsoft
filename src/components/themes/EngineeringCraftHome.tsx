import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pin } from "lucide-react";
import {
  ReferenceShowcase,
  type ReferenceItem,
} from "@/components/ReferenceShowcase";
import { ContactSection } from "@/components/ContactSection";
import { SafeImage } from "@/components/SafeImage";
import { formatDateTR, getAnnouncementMeta } from "@/lib/utils";

interface NewsCardItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  coverImage: string | null;
  publishedAt: Date;
}

interface AnnouncementCardItem {
  id: string;
  title: string;
  content: string;
  type: string;
  isPinned: boolean;
  createdAt: Date;
}

const SERVICES = [
  {
    index: "01",
    title: "Özel Web Yazılım",
    desc: "İş süreçlerinize göre sıfırdan geliştirilen, güvenli, hızlı ve sürdürülebilir TypeScript ve Next.js sistemleri.",
  },
  {
    index: "02",
    title: "Kurumsal Web Tasarım",
    desc: "Markanızın güvenilirliğini öne çıkaran, sade tipografiyle kurgulanmış ve her cihazda kusursuz çalışan arayüzler.",
  },
  {
    index: "03",
    title: "SaaS & API Mimarisi",
    desc: "Çok kullanıcılı iş portalları, yönetim panelleri, ödeme entegrasyonları ve ölçeklenebilir arka uç servisleri.",
  },
  {
    index: "04",
    title: "Performans & SEO",
    desc: "Yüksek açılış hızı, temiz semantik yapı ve arama motorlarında güçlü görünürlük sağlayan teknik optimizasyon.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Keşif",
    desc: "Hedeflerinizi ve iş akışınızı dinleyip net bir kapsam belirliyoruz.",
  },
  {
    step: "02",
    title: "Tasarım",
    desc: "Karmaşadan uzak, markanıza özel arayüzleri onayınıza sunuyoruz.",
  },
  {
    step: "03",
    title: "Geliştirme",
    desc: "Temiz kod ve veritabanı mimarisiyle projeyi test ortamında hazırlıyoruz.",
  },
  {
    step: "04",
    title: "Yayın",
    desc: "Güvenlik, hız ve yönetim paneli kontrolleriyle sitenizi canlıya alıyoruz.",
  },
];

export function EngineeringCraftHome({
  references,
  latestNews,
  announcements,
}: {
  references: ReferenceItem[];
  latestNews: NewsCardItem[];
  announcements: AnnouncementCardItem[];
}) {
  const heroProject =
    references.find((r) => r.slug === "trakyacomputing") ?? references[0];

  return (
    <div className="bg-[#08090c] text-zinc-200">
      {/* HERO — Pure Executive Clarity, Zero Clutter */}
      <section className="pt-20 pb-20 sm:pt-28 sm:pb-28 border-b border-zinc-800/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
            GridLab Software
          </p>

          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold text-white tracking-[-0.035em] leading-[1.06]">
            Kurumsal Yazılım ve{" "}
            <span className="text-zinc-400">Dijital Ürün Mühendisliği</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-normal">
            Markalar ve kurumlar için hızlı, güvenilir ve karmaşadan uzak web
            platformları tasarlayıp geliştiriyoruz.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#referanslar"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors"
            >
              Projelerimizi İncele
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-zinc-200 border border-zinc-700/90 hover:border-zinc-400 hover:text-white transition-colors"
            >
              İletişime Geç
            </a>
          </div>
        </div>

        {/* Single Clean Showcase Frame */}
        {heroProject && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
            <div className="rounded-2xl overflow-hidden border border-zinc-800/90 bg-[#0d0f14] shadow-2xl">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#08090c]">
                <SafeImage
                  src={heroProject.imageUrl}
                  alt={heroProject.title}
                  fallbackLabel={heroProject.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="px-5 sm:px-6 py-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-3 text-zinc-400">
                  <span className="text-white font-medium">
                    {heroProject.title}
                  </span>
                  <span className="text-zinc-700">•</span>
                  <span>{heroProject.category}</span>
                </div>
                {heroProject.liveUrl && (
                  <a
                    href={heroProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors font-medium"
                  >
                    Canlı Projeyi Gör
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* HİZMETLER — Minimalist Typographic Columns (No Cluttered Boxes) */}
      <section
        id="hizmetler"
        className="py-20 sm:py-24 border-b border-zinc-800/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Hizmetler
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Net Mimari, Ölçülebilir Kalite
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="border-t border-zinc-800 pt-6 space-y-3"
              >
                <span className="text-xs font-mono text-zinc-500">
                  {service.index}
                </span>
                <h3 className="text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFERANSLAR — Clean Gallery */}
      <section
        id="referanslar"
        className="py-20 sm:py-24 border-b border-zinc-800/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Seçili Çalışmalar
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Referanslarımız
            </h2>
          </div>

          <ReferenceShowcase
            references={references}
            theme="engineering-craft"
          />
        </div>
      </section>

      {/* SÜREÇ — Calm 4-Step Editorial Row */}
      <section
        id="surec"
        className="py-20 sm:py-24 border-b border-zinc-800/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              Süreç
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Dört Adımda Teslimat
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-zinc-800 pt-6 space-y-2.5"
              >
                <span className="text-xs font-mono text-zinc-500">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HABERLER & DUYURULAR — Clean Journal Lists */}
      <section
        id="icerikler"
        className="py-20 sm:py-24 border-b border-zinc-800/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-zinc-800">
                <h2 className="text-2xl font-semibold text-white tracking-tight">
                  Son Haberler
                </h2>
                <Link
                  href="/haberler?previewTheme=engineering-craft"
                  className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  Tümünü Gör
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-zinc-800/70">
                {latestNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/haberler/${item.slug}?previewTheme=engineering-craft`}
                    className="group py-6 flex items-start justify-between gap-6 block"
                  >
                    <div className="space-y-2 min-w-0">
                      <div className="flex items-center gap-3 text-xs text-zinc-500">
                        <span>{item.category}</span>
                        <span>•</span>
                        <span>{formatDateTR(item.publishedAt)}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-zinc-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-400 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-zinc-600 group-hover:text-white shrink-0 mt-1 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-zinc-800">
                <h2 className="text-2xl font-semibold text-white tracking-tight">
                  Duyurular
                </h2>
                <Link
                  href="/duyurular?previewTheme=engineering-craft"
                  className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  Tümünü Gör
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-zinc-800/70">
                {announcements.map((ann) => {
                  const meta = getAnnouncementMeta(ann.type);
                  return (
                    <Link
                      key={ann.id}
                      href="/duyurular?previewTheme=engineering-craft"
                      className="group py-5 block space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                        <span className="inline-flex items-center gap-2">
                          <span className="text-zinc-300 font-medium">
                            {meta.label}
                          </span>
                          {ann.isPinned && (
                            <span className="inline-flex items-center gap-1 text-zinc-400">
                              <Pin className="h-3 w-3" />
                              Sabitlenmiş
                            </span>
                          )}
                        </span>
                        <span>{formatDateTR(ann.createdAt)}</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-medium text-white group-hover:text-zinc-300 transition-colors">
                        {ann.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2">
                        {ann.content}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim" className="py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              İletişim
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em]">
              Projeniz İçin Görüşelim
            </h2>
            <p className="mt-3 text-zinc-400">
              Projenizi kısaca paylaşın; ekibimiz aynı iş günü içinde dönüş
              yapsın.
            </p>
          </div>

          <ContactSection theme="engineering-craft" />
        </div>
      </section>
    </div>
  );
}
