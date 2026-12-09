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
  Megaphone,
  Calendar,
} from "lucide-react";
import { HeroEditorialPanel } from "@/components/HeroEditorialPanel";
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

const SECTORS = [
  "Otomotiv & Servis",
  "Gayrimenkul",
  "Eğitim Kurumları",
  "Sağlık & Estetik",
  "Tarım & E-Ticaret",
  "BT & Güvenlik",
];

const SERVICES = [
  {
    index: "01",
    icon: Code2,
    title: "Özel Web Yazılım",
    desc: "İş süreçlerinize göre sıfırdan tasarlanan, bakımı kolay, güvenli ve uzun ömürlü TypeScript & Next.js web uygulamaları.",
    deliverables: ["Özel Yönetim Paneli", "Yetki & Rol Yönetimi", "Modüler Mimari"],
  },
  {
    index: "02",
    icon: Globe,
    title: "Kurumsal Web Platformları",
    desc: "Markanızın sahadaki gerçek kalitesini yansıtan, hızlı açılan, mobil uyumlu ve dönüşüm odaklı kurumsal vitrinler.",
    deliverables: ["Özgün Arayüz Tasarımı", "Hızlı İletişim Akışları", "Yerel SEO"],
  },
  {
    index: "03",
    icon: Cpu,
    title: "SaaS & API Entegrasyonları",
    desc: "Çok kullanıcılı iş portalları, ödeme/kargo/CRM entegrasyonları ve kurum içi sistemlerle konuşan REST API katmanları.",
    deliverables: ["Multi-Tenant Yapı", "Üçüncü Parti API", "Veritabanı Tasarımı"],
  },
  {
    index: "04",
    icon: Gauge,
    title: "Performans & Teknik SEO",
    desc: "Mevcut veya yeni web projelerinde sayfa açılış hızlarını iyileştirme, Core Web Vitals optimizasyonu ve arama motoru altyapısı.",
    deliverables: ["Core Web Vitals", "Yapısal Veri (Schema)", "Sürekli İzleme"],
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: Compass,
    title: "Keşif & Kapsam",
    deliverable: "Proje Planı",
    desc: "Sektörünüzü, hedef müşterilerinizi ve iş akışlarınızı dinleyip net bir teknik kapsam çıkarıyoruz.",
  },
  {
    step: "02",
    icon: PenTool,
    title: "Arayüz & Prototip",
    deliverable: "Tasarım Onayı",
    desc: "Karmaşadan uzak, marka kimliğinize uygun arayüzleri masaüstü ve mobil için hazırlayıp onayınıza sunuyoruz.",
  },
  {
    step: "03",
    icon: Terminal,
    title: "Geliştirme & Test",
    deliverable: "Test Ortamı",
    desc: "Temiz kod, veritabanı bağlantıları ve hız testleriyle ürünü canlı öncesi önizleme ortamında paylaşıyoruz.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Yayın & Bakım",
    deliverable: "Canlı Destek",
    desc: "Alan adı, SSL, performans kontrolleri ve içerik yönetim paneliyle sitenizi yayına alıp bakımını sürdürüyoruz.",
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
  return (
    <div>
      {/* HERO */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                GridLab Software • Kurumsal Yazılım Stüdyosu
              </p>

              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]">
                İşletmeniz İçin{" "}
                <span className="text-zinc-400">
                  Hızlı, Güvenilir ve Ölçeklenebilir
                </span>{" "}
                Web Yazılımları
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                Kurumsal web platformları, sektörel portallar ve özel yönetim
                sistemlerini tasarımdan canlı yayına kadar tek mühendislik
                ekibiyle geliştiriyoruz.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#referanslar"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors"
                >
                  Projelerimizi İncele
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#iletisim"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-[#121317] text-zinc-100 border border-zinc-700 hover:border-zinc-500 transition-colors"
                >
                  Proje Görüşmesi Planla
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-800/80 max-w-lg">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    {references.length}+
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5">
                    Yayında Proje
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    Uçtan Uca
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5">
                    Tasarım &amp; Yazılım
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">
                    Doğrudan
                  </div>
                  <div className="text-xs text-zinc-500 mt-0.5">
                    Mühendis İletişimi
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroEditorialPanel references={references} />
            </div>
          </div>

          {/* Sector Bar */}
          <div className="mt-14 pt-6 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Çalıştığımız Sektörler
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="px-3 py-1 rounded-md text-xs text-zinc-300 bg-[#121317] border border-zinc-800"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HİZMETLER (ARCHITECTURAL 2x2 GRID) */}
      <section
        id="hizmetler"
        className="py-20 bg-[#0c0d10] border-b border-zinc-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                Hizmetlerimiz
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
                İhtiyaca Özel Mühendislik Çözümleri
              </h2>
              <p className="mt-3 text-zinc-400">
                Hazır şablonlar yerine işletmenizin çalışma biçimine uygun,
                hızlı ve yönetilebilir yazılım altyapıları kuruyoruz.
              </p>
            </div>
            <a
              href="#iletisim"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 shrink-0"
            >
              Teklif Alın
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800 border border-zinc-800 rounded-xl overflow-hidden">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-[#121317] p-7 sm:p-8 flex flex-col justify-between space-y-6 hover:bg-[#15171d] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="h-10 w-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-blue-400" />
                      </div>
                      <span className="text-xs font-mono text-zinc-500">
                        {service.index}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-800/80">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded text-xs text-zinc-300 bg-[#09090b] border border-zinc-800"
                      >
                        {item}
                      </span>
                    ))}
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
        className="py-20 border-b border-zinc-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              Referanslar
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Yayındaki Müşteri Projeleri
            </h2>
            <p className="mt-3 text-zinc-400">
              Farklı sektörlerdeki iş ortaklarımız için geliştirdiğimiz ve aktif
              olarak yayında olan projeleri inceleyin.
            </p>
          </div>

          <ReferenceShowcase
            references={references}
            theme="engineering-craft"
          />
        </div>
      </section>

      {/* HABERLER & DUYURULAR */}
      <section
        id="icerikler"
        className="py-20 bg-[#0c0d10] border-b border-zinc-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                    Blog &amp; Notlar
                  </p>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    Son Haberler
                  </h2>
                </div>
                <Link
                  href="/haberler?previewTheme=engineering-craft"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  Tüm Haberler
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {latestNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/haberler/${item.slug}?previewTheme=engineering-craft`}
                    className="group block rounded-xl bg-[#121317] border border-zinc-800 hover:border-zinc-600 p-4 sm:p-5 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="sm:w-44 aspect-video sm:aspect-[16/10] rounded-lg overflow-hidden shrink-0 border border-zinc-800 bg-[#09090b]">
                        <SafeImage
                          src={item.coverImage}
                          alt={item.title}
                          fallbackLabel={item.category}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2.5 text-xs mb-2">
                            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/25 font-medium">
                              {item.category}
                            </span>
                            <span className="inline-flex items-center gap-1 text-zinc-500 font-mono">
                              <Calendar className="h-3 w-3" />
                              {formatDateTR(item.publishedAt)}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-zinc-400 line-clamp-2">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    Güncel Akış
                  </p>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
                    Duyurular
                  </h2>
                </div>
                <Link
                  href="/duyurular?previewTheme=engineering-craft"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300"
                >
                  Tüm Duyurular
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-3.5">
                {announcements.map((ann) => {
                  const meta = getAnnouncementMeta(ann.type);
                  return (
                    <Link
                      key={ann.id}
                      href="/duyurular?previewTheme=engineering-craft"
                      className="block rounded-xl bg-[#121317] border border-zinc-800 hover:border-zinc-600 p-5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium bg-zinc-800 text-zinc-200 border border-zinc-700">
                          <Megaphone className="h-3 w-3 text-blue-400" />
                          {meta.label}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                          {ann.isPinned && (
                            <span className="inline-flex items-center gap-1 text-blue-400">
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
                      <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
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

      {/* ÇALIŞMA SÜRECİ */}
      <section id="surec" className="py-20 border-b border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              Çalışma Yöntemimiz
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Şeffaf ve Ölçülebilir Teslimat
            </h2>
            <p className="mt-3 text-zinc-400">
              İlk toplantıdan yayına kadar her aşamayı doğrudan geliştirici
              ekiple yürütüyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 rounded-xl overflow-hidden">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-[#121317] p-6 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="h-5 w-5 text-blue-400" />
                      <span className="text-sm font-mono font-semibold text-zinc-500">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-zinc-800/80">
                    <span className="text-xs font-mono text-zinc-300">
                      Çıktı: {item.deliverable}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              İletişim
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Projeniz İçin Görüşelim
            </h2>
            <p className="mt-3 text-zinc-400">
              Yeni bir web projesi, kurumsal dönüşüm veya teknik destek için
              bize yazın.
            </p>
          </div>

          <ContactSection theme="engineering-craft" />
        </div>
      </section>
    </div>
  );
}
