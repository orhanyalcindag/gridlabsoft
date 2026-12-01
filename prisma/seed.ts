import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@gridlabsoft.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "GridLab2026!";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      passwordHash,
      name: "GridLab Admin",
    },
    create: {
      email: adminEmail,
      passwordHash,
      name: "GridLab Admin",
    },
  });

  const references = [
    {
      title: "NovaFinans Kurumsal Portal",
      slug: "novafinans-kurumsal-portal",
      category: "Kurumsal Web",
      clientName: "NovaFinans A.Ş.",
      shortDesc:
        "Finansal danışmanlık ve yatırımcı ilişkileri için 100 Lighthouse skorlu çok dilli kurumsal web platformu.",
      fullDesc:
        "NovaFinans A.Ş. için geliştirilen yeni nesil kurumsal web platformu; yatırımcı raporları, canlı piyasa özetleri ve çok dilli içerik yönetimi altyapısıyla yüksek erişilebilirlik ve güvenlik standartlarında tasarlandı.\n\nStatik önbellekleme (ISR) ve edge dağıtım katmanı sayesinde global ziyaretçilere 35ms altında ilk yanıt süresi (TTFB) sunar.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL",
      imageUrl: "/showcase/novafinans.svg",
      liveUrl: "https://gridlabsoft.com",
      featured: true,
      order: 1,
      published: true,
    },
    {
      title: "PulseOps Bulut İzleme Platformu",
      slug: "pulseops-bulut-izleme-platformu",
      category: "SaaS",
      clientName: "PulseOps Teknoloji",
      shortDesc:
        "Mikroservislerin gerçek zamanlı gecikme, hata oranı ve kaynak kullanımını takip eden çok kiracılı SaaS ürünü.",
      fullDesc:
        "PulseOps, dağıtık bulut altyapılarını tek bir karanlık mod kontrol panelinden gözlemlemeyi sağlayan B2B SaaS platformudur.\n\nWebSocket tabanlı canlı telemetri akışı, rol bazlı erişim kontrolü (RBAC), özel uyarı kuralları ve faturalandırma entegrasyonu GridLab mühendislik ekibi tarafından uçtan uca geliştirildi.",
      techStack: "Next.js, React, TypeScript, Node.js, Redis, WebSockets",
      imageUrl: "/showcase/pulseops.svg",
      liveUrl: "https://gridlabsoft.com",
      featured: true,
      order: 2,
      published: true,
    },
    {
      title: "Veloce Lojistik Filo Yönetimi",
      slug: "veloce-lojistik-filo-yonetimi",
      category: "Web Uygulaması",
      clientName: "Veloce Lojistik Ltd.",
      shortDesc:
        "500+ aracın rota optimizasyonu, teslimat doğrulama ve canlı harita takibini yöneten operasyon uygulaması.",
      fullDesc:
        "Veloce Lojistik için tasarlanan web tabanlı filo ve sevkiyat yönetim portalı; sürücü görev atamalarını, yakıt verimliliği analizlerini ve müşteri bildirim otomasyonlarını tek ekranda birleştirir.\n\nÖzel API katmanı sayesinde ERP ve muhasebe sistemleriyle çift yönlü senkronizasyon sağlar.",
      techStack: "TypeScript, Next.js, Tailwind CSS, REST API, SQLite/PostgreSQL",
      imageUrl: "/showcase/veloce.svg",
      liveUrl: "https://gridlabsoft.com",
      featured: false,
      order: 3,
      published: true,
    },
    {
      title: "Kroma Design Studio Mağaza",
      slug: "kroma-design-studio-magaza",
      category: "E-Ticaret",
      clientName: "Kroma Studio",
      shortDesc:
        "Yüksek çözünürlüklü ürün vitrini, anlık stok kontrolü ve tek sayfa ödeme akışına sahip headless e-ticaret deneyimi.",
      fullDesc:
        "Minimalist endüstriyel tasarım ürünleri üreten Kroma Studio için geliştirilen headless e-ticaret mimarisi, geleneksel şablonlara kıyasla dönüşüm oranlarında %42 artış sağladı.\n\nOptimize edilmiş görsel dağıtımı, akıllı sepet kuralları ve güvenli ödeme entegrasyonu ile mobil cihazlarda akıcı bir alışveriş deneyimi sunar.",
      techStack: "Next.js App Router, TypeScript, Prisma, Tailwind CSS, Stripe",
      imageUrl: "/showcase/kroma.svg",
      liveUrl: "https://gridlabsoft.com",
      featured: true,
      order: 4,
      published: true,
    },
  ];

  for (const ref of references) {
    await prisma.reference.upsert({
      where: { slug: ref.slug },
      update: ref,
      create: ref,
    });
  }

  const newsItems = [
    {
      title: "Next.js 15 ve Edge Mimari ile Kurumsal Performans Standartları",
      slug: "nextjs-15-ve-edge-mimari-ile-kurumsal-performans",
      category: "Teknoloji",
      summary:
        "Modern web uygulamalarında 40ms altı TTFB, React Server Components ve hibrit önbellekleme stratejilerini nasıl uyguluyoruz?",
      content: `## Kurumsal Web'de Hız Artık Bir Seçenek Değil

Günümüz dijital ekosisteminde kullanıcıların bir web sayfasının açılması için beklediği süre **2 saniyenin altına** inmiş durumda. GridLab Software olarak geliştirdiğimiz her projede Core Web Vitals metriklerini tasarım aşamasından itibaren mimarinin merkezine koyuyoruz.

### Neden Hibrit Mimari?

1. **React Server Components (RSC):** İstemciye gönderilen JavaScript paket boyutunu %45'e kadar azaltır.
2. **Edge Middleware & Güvenlik:** Oturum doğrulama ve coğrafi yönlendirmeler sunucu yükü oluşturmadan kenar düğümlerde tamamlanır.
3. **Akıllı Önbellekleme:** Dinamik veritabanı içerikleri anlık geçersiz kılma (revalidation) ile her zaman güncel kalır.

\`\`\`ts
export const runtimeConfig = {
  ttfbTargetMs: 35,
  lighthouseScore: 100,
  securityHeaders: "strict",
};
\`\`\`

Detaylı teknik danışmanlık ve mimari inceleme için bizimle iletişime geçebilirsiniz.`,
      coverImage: "/showcase/news-edge.svg",
      published: true,
      publishedAt: new Date("2026-11-24T10:00:00Z"),
    },
    {
      title: "GridLab Software 2026 Yol Haritası ve Yeni SaaS Altyapı Servislerimiz",
      slug: "gridlab-software-2026-yol-haritasi",
      category: "Şirket Haberleri",
      summary:
        "Özel yazılım geliştirme süreçlerimizi hızlandıran modüler SaaS başlangıç kitimiz ve kurumsal bakım SLA paketlerimiz yayında.",
      content: `## 2026'da Daha Hızlı Teslimat, Daha Güçlü Altyapı

GridLab Software olarak geride bıraktığımız dönemde finans, lojistik ve e-ticaret dikeylerinde onlarca yüksek trafikli projeyi başarıyla canlıya aldık.

### Yeni Dönem Odak Alanlarımız

- **Çok Kiracılı (Multi-Tenant) SaaS Mimarisi:** Girişimlerin fikirden ürüne geçiş süresini yarıya indiren hazır kimlik doğrulama, rol yönetimi ve faturalandırma altyapısı.
- **Sürekli Performans Gözlemi:** Canlıya alınan tüm kurumsal projeler için 7/24 uptime, hata izleme ve otomatik yedekleme.
- **SEO & Yapay Zeka Uyumlu İçerik Yapısı:** Arama motorları ve semantik dizinleyiciler için optimize edilmiş temiz HTML ve yapılandırılmış veri şemaları.

Yeni projelerinizde teknoloji ortağınız olmaktan mutluluk duyarız.`,
      coverImage: "/showcase/news-roadmap.svg",
      published: true,
      publishedAt: new Date("2026-11-18T09:30:00Z"),
    },
    {
      title: "GridLab Core v2.4: Sıfır Kesinti Dağıtım ve Otomatik SEO Denetimi",
      slug: "gridlab-core-v2-4-surum-notlari",
      category: "Sürüm Notları",
      summary:
        "Müşterilerimiz için kullandığımız iç CMS ve dağıtım çekirdeğimiz v2.4 sürümüyle gelişmiş medya yönetimi ve anlık önizleme kazandı.",
      content: `## GridLab Core v2.4 Yenilikleri

Kurumsal müşterilerimizin içeriklerini zahmetsizce yönetebilmesi için geliştirdiğimiz **GridLab CMS** altyapısı v2.4 sürümüne güncellendi.

### Öne Çıkan İyileştirmeler

- **Gelişmiş Markdown Editörü:** Haber ve teknik dokümantasyon yazımında canlı önizleme desteği.
- **Akıllı Duyuru Bandı Yönetimi:** Tarih bazlı otomatik sonlanma ve öncelik sabitleme.
- **Güvenli Medya Yükleme:** Yerel optimize depolama ve harici CDN URL desteği.

Tüm aktif bakım anlaşmalı müşterilerimizin panelleri otomatik olarak güncellenmiştir.`,
      coverImage: "/showcase/news-release.svg",
      published: true,
      publishedAt: new Date("2026-11-10T14:15:00Z"),
    },
  ];

  for (const item of newsItems) {
    await prisma.news.upsert({
      where: { slug: item.slug },
      update: item,
      create: item,
    });
  }

  const existingAnnouncements = await prisma.announcement.count();
  if (existingAnnouncements === 0) {
    await prisma.announcement.createMany({
      data: [
        {
          title: "2026 Q4 Kurumsal Dijital Dönüşüm & Web Altyapı Paketi Başvuruları Açıldı",
          content:
            "Yıl sonu planlamanız kapsamında özel web yazılım, SaaS MVP geliştirme ve performans iyileştirme projelerinde ücretsiz teknik keşif toplantısı fırsatından yararlanın.",
          type: "CAMPAIGN",
          isPinned: true,
          showBanner: true,
          published: true,
        },
        {
          title: "GridLab Bulut & Edge CDN Düğüm Güncellemesi Tamamlandı",
          content:
            "Avrupa ve Türkiye lokasyonlu edge önbellek düğümlerimiz yeni nesil HTTP/3 altyapısına yükseltildi. Tüm barındırılan müşteri projelerinde ortalama yanıt süresi %18 iyileştirildi.",
          type: "UPDATE",
          isPinned: false,
          showBanner: false,
          published: true,
        },
      ],
    });
  }

  const existingMessages = await prisma.contactMessage.count();
  if (existingMessages === 0) {
    await prisma.contactMessage.createMany({
      data: [
        {
          name: "Ahmet Yılmaz",
          email: "ahmet@ornekteknoloji.com",
          subject: "B2B SaaS Platformu Teklif Talebi",
          message:
            "Merhaba GridLab ekibi, lojistik süreçlerimizi yönetmek için Next.js ve PostgreSQL tabanlı bir SaaS paneli geliştirmek istiyoruz. Ön görüşme planlayabilir miyiz?",
          isRead: false,
        },
        {
          name: "Selin Kaya",
          email: "selin.kaya@kromastudio.com",
          subject: "Kurumsal Web Sitesi Yenileme",
          message:
            "Mevcut kurumsal sitemizin performansını artırmak ve içerik yönetim paneli eklemek istiyoruz. Tahmini süre ve bütçe bilgisi paylaşabilir misiniz?",
          isRead: true,
        },
      ],
    });
  }

  console.log("Seed tamamlandı:", {
    adminEmail,
    references: references.length,
    news: newsItems.length,
  });
}

main()
  .catch((e) => {
    console.error("Seed hatası:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
