import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Layers,
  Clock,
  Pin,
} from "lucide-react";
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

const TRUST_PILLARS = [
  {
    icon: Sparkles,
    title: "Atölye Kalitesi",
    desc: "Her satırda özgün, sade ve uzun ömürlü mühendislik",
  },
  {
    icon: Layers,
    title: "Uçtan Uca Tasarım",
    desc: "Marka kimliğinden veritabanı mimarisine bütünleşik süreç",
  },
  {
    icon: Clock,
    title: "Zamanında Teslimat",
    desc: "Planlı sprintler ve şeffaf ilerleme paylaşımı",
  },
  {
    icon: ShieldCheck,
    title: "Kurumsal Güvenlik",
    desc: "Yüksek hız, SSL ve sürekli bakım güvencesi",
  },
];

const SERVICES = [
  {
    index: "01",
    title: "Özel Web Yazılım",
    desc: "İş süreçlerinize göre sıfırdan şekillenen, hızlı, güvenli ve yönetimi kolay kurumsal web uygulamaları.",
  },
  {
    index: "02",
    title: "Kurumsal Web Tasarım",
    desc: "Ziyaretçiye ilk bakışta güven ve prestij hissi veren, sade ve zamansız dijital vitrinler.",
  },
  {
    index: "03",
    title: "SaaS & Yönetim Panelleri",
    desc: "İçerik, sipariş, randevu ve müşteri süreçlerinizi tek merkezden yönetmenizi sağlayan özel CMS sistemleri.",
  },
  {
    index: "04",
    title: "Performans & SEO",
    desc: "Arama motorlarında üst sıraları hedefleyen temiz HTML yapısı ve milisaniyelik açılış performansı.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Keşif & Analiz",
    desc: "Markanızı, müşterilerinizi ve hedeflerinizi dinleyerek doğru mimariyi planlıyoruz.",
  },
  {
    step: "02",
    title: "Tasarım & Kalıp",
    desc: "Karmaşadan uzak, sade ve seçkin arayüz taslaklarını onayınıza sunuyoruz.",
  },
  {
    step: "03",
    title: "Geliştirme & Test",
    desc: "Modern web teknolojileriyle hızlı, mobil uyumlu ve güvenli sistemi inşa ediyoruz.",
  },
  {
    step: "04",
    title: "Yayın & Eşlik",
    desc: "Canlıya geçiş, eğitim ve sonrasında kesintisiz teknik destekle yanınızda oluyoruz.",
  },
];

export function LuxuryAtelierHome({
  references,
  latestNews,
  announcements,
}: {
  references: ReferenceItem[];
  latestNews: NewsCardItem[];
  announcements: AnnouncementCardItem[];
}) {
  const heroProject =
    references.find((r) => r.slug === "tatlipinar-gayrimenkul") ?? references[0];
  const storyProject =
    references.find((r) => r.slug === "simay-yorulmaz-health-beauty") ??
    references[1] ??
    references[0];

  return (
    <div className="bg-[#FAF6F3] text-[#141414]">
      {/* 1. Editorial Hero Banner (D&ARS inspired, clean & uncluttered) */}
      <section className="bg-[#EFE3DC]/70 border-b border-[#C5A47E]/30 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-[#C5A47E]" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8865E]">
                  GridLab Software — Yazılım Atölyesi
                </span>
              </div>

              <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide leading-[1.08] text-[#141414]">
                Sessiz Gücün Mühendislik İmzası
              </h1>

              <p className="text-sm sm:text-base text-[#5A5552] max-w-xl leading-relaxed">
                Kurumlar ve seçkin markalar için zamansız web platformları, özel
                yazılımlar ve yüksek hızlı dijital deneyimler tasarlıyoruz.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#referanslar"
                  className="inline-flex items-center gap-3 bg-[#141414] text-[#FAF6F3] px-8 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#A8865E] transition-colors rounded-sm"
                >
                  Projeleri Keşfet
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#iletisim"
                  className="inline-flex items-center gap-2 border border-[#141414]/30 bg-white/60 text-[#141414] px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:border-[#141414] hover:bg-white transition-colors rounded-sm"
                >
                  Proje Görüşmesi
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              {heroProject && (
                <div className="bg-white border border-[#C5A47E]/35 p-2.5 sm:p-3 rounded-sm shadow-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5ECE6]">
                    <SafeImage
                      src={heroProject.imageUrl}
                      alt={heroProject.title}
                      fallbackLabel={heroProject.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-[#5A5552] truncate">
                      <span className="font-serif-luxury text-base text-[#141414] truncate">
                        {heroProject.title}
                      </span>
                      <span className="text-[#C5A47E]">•</span>
                      <span className="text-[11px] uppercase tracking-[0.14em] shrink-0">
                        {heroProject.category}
                      </span>
                    </div>
                    {heroProject.liveUrl && (
                      <a
                        href={heroProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#A8865E] hover:text-[#141414] shrink-0"
                      >
                        İncele
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Boutique Trust Bar */}
      <section className="bg-white border-b border-[#C5A47E]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs">
            {TRUST_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <Icon
                    className="h-5 w-5 text-[#A8865E] shrink-0"
                    strokeWidth={1.4}
                  />
                  <div>
                    <p className="font-medium uppercase tracking-wider text-[#141414]">
                      {item.title}
                    </p>
                    <p className="text-[#5A5552] text-[11px]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured References Showcase */}
      <section
        id="referanslar"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8865E] block mb-2">
              Öne Çıkanlar
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal tracking-wide text-[#141414]">
              Seçili Projeler &amp; Referanslar
            </h2>
          </div>
          <a
            href="#iletisim"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#141414] border-b border-[#C5A47E] pb-1 hover:text-[#A8865E] transition-colors self-start sm:self-auto"
          >
            Projenizi Konuşalım
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <ReferenceShowcase references={references} theme="luxury-atelier" />
      </section>

      {/* 4. Services & Methodology on Cream Background */}
      <section
        id="hizmetler"
        className="bg-[#F5ECE6] py-16 sm:py-20 border-y border-[#C5A47E]/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8865E] block mb-2">
              Uzmanlık
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl tracking-wide text-[#141414]">
              Yazılım Mimarimizin Temel Taşları
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="bg-white border border-[#C5A47E]/25 rounded-sm p-7 flex flex-col justify-between space-y-4 hover:border-[#C5A47E] transition-colors"
              >
                <div>
                  <span className="font-serif-luxury text-2xl text-[#A8865E] block mb-3">
                    {service.index}
                  </span>
                  <h3 className="font-serif-luxury text-2xl font-normal text-[#141414] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A5552] leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Process Strip inside Cream Section */}
          <div id="surec" className="mt-16 pt-12 border-t border-[#C5A47E]/25">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8865E] block mb-1.5">
                  Metodoloji
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#141414]">
                  Dört Adımda Atölye Süreci
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="border-t border-[#C5A47E]/50 pt-4 space-y-2"
                >
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#A8865E]">
                    Adım {item.step}
                  </span>
                  <h4 className="font-serif-luxury text-xl text-[#141414]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5A5552] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Brand Story / Studio Feature (D&ARS Section 6 aesthetic) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#C5A47E]/25 p-6 sm:p-12 rounded-sm">
          <div className="lg:col-span-6 space-y-5 lg:pr-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A47E]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8865E]">
                Stüdyo Yaklaşımı
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal leading-snug text-[#141414]">
              GridLab Software: Sadelik ve Mühendislik Dengesi
            </h2>
            <p className="text-sm text-[#5A5552] leading-relaxed">
              Her projeyi kalıcı bir dijital yatırım olarak ele alıyoruz. Geçici
              görsel gürültüden uzak, hızlı açılan, yönetim paneliyle kolayca
              güncellenen ve markanızın prestijini ilk saniyede hissettiren
              sistemler geliştiriyoruz.
            </p>
            <div className="pt-2">
              <a
                href="#iletisim"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#141414] border-b border-[#C5A47E] pb-1 hover:text-[#A8865E] transition-colors"
              >
                Ekibimizle Tanışın
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            {storyProject?.imageUrl && (
              <div className="aspect-[16/10] w-full overflow-hidden border border-[#C5A47E]/25 rounded-sm bg-[#EFE3DC]">
                <SafeImage
                  src={storyProject.imageUrl}
                  alt={storyProject.title}
                  fallbackLabel={storyProject.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. News & Announcements Editorial Lists */}
      <section
        id="icerikler"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white border border-[#C5A47E]/25 p-6 sm:p-10 rounded-sm">
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#C5A47E]/30">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-[#141414]">
                Bülten &amp; Haberler
              </h2>
              <Link
                href="/haberler?previewTheme=luxury-atelier"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#A8865E] hover:text-[#141414] transition-colors"
              >
                Tümü
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#C5A47E]/20">
              {latestNews.map((item) => (
                <Link
                  key={item.id}
                  href={`/haberler/${item.slug}?previewTheme=luxury-atelier`}
                  className="group py-5 flex items-start justify-between gap-4 block"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-[#A8865E]">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span className="text-[#5A5552]">
                        {formatDateTR(item.publishedAt)}
                      </span>
                    </div>
                    <h3 className="font-serif-luxury text-xl text-[#141414] group-hover:text-[#A8865E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A5552] line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#A8865E] group-hover:text-[#141414] shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#C5A47E]/30">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-[#141414]">
                Duyurular
              </h2>
              <Link
                href="/duyurular?previewTheme=luxury-atelier"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-[#A8865E] hover:text-[#141414] transition-colors"
              >
                Tümü
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#C5A47E]/20">
              {announcements.map((ann) => {
                const meta = getAnnouncementMeta(ann.type);
                return (
                  <Link
                    key={ann.id}
                    href="/duyurular?previewTheme=luxury-atelier"
                    className="group py-5 block space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em]">
                      <span className="inline-flex items-center gap-2 text-[#A8865E] font-medium">
                        <span>{meta.label}</span>
                        {ann.isPinned && (
                          <span className="inline-flex items-center gap-1 text-[#141414]">
                            <Pin className="h-3 w-3" />
                            Sabitlenmiş
                          </span>
                        )}
                      </span>
                      <span className="text-[#5A5552]">
                        {formatDateTR(ann.createdAt)}
                      </span>
                    </div>
                    <h3 className="font-serif-luxury text-lg text-[#141414] group-hover:text-[#A8865E] transition-colors">
                      {ann.title}
                    </h3>
                    <p className="text-xs text-[#5A5552] line-clamp-2">
                      {ann.content}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact */}
      <section
        id="iletisim"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-4"
      >
        <div className="max-w-xl mb-10">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8865E] block mb-2">
            İletişim
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-normal tracking-wide text-[#141414]">
            Projeniz İçin Görüşelim
          </h2>
          <p className="mt-2.5 text-sm text-[#5A5552]">
            Fikirlerinizi ve beklentilerinizi paylaşın; aynı iş günü içinde
            dönüş yapalım.
          </p>
        </div>

        <ContactSection theme="luxury-atelier" />
      </section>
    </div>
  );
}
