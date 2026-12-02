import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@gridlabsoft.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "GridLab2026!";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });
  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        passwordHash,
        name: "GridLab Admin",
      },
    });
  }

  const references = [
    {
      title: "Aygün Oto Elektronik 2",
      slug: "aygun-oto-elektronik-2",
      category: "Kurumsal Web",
      clientName: "Aygün Oto Elektronik 2",
      shortDesc:
        "Lüleburgaz'da araç beyin (ECU) tamiri, arıza tespit ve oto elektrik hizmetleri sunan modern kurumsal web sitesi.",
      fullDesc:
        "Aygün Oto Elektronik 2 için geliştirilen yüksek hızlı kurumsal web platformu; araç beyin (ECU) tamiri, diagnostik arıza tespiti ve oto elektrik çözümlerini net bir hizmet mimarisiyle sunar.\n\nMobil öncelikli tasarım, tek tıkla arama/WhatsApp bağlantıları ve yerel arama motoru optimizasyonu (SEO) ile servis taleplerini doğrudan artırmak üzere kurgulandı.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Vercel, Yerel SEO",
      imageUrl: "/showcase/aygun-oto.png",
      liveUrl: "https://aygunotoelektronik2.vercel.app/",
      featured: true,
      order: 1,
      published: true,
    },
    {
      title: "Trakyacomputing BT Çözümleri",
      slug: "trakyacomputing",
      category: "Web Uygulaması",
      clientName: "Trakyacomputing",
      shortDesc:
        "Özel yazılım geliştirme, IP kamera & güvenlik altyapıları, donanım ve 3D saha çözümlerini birleştiren teknoloji ajansı platformu.",
      fullDesc:
        "Trakya'nın bütünleşik teknoloji ve yazılım çözüm ortağı Trakyacomputing için hazırlanan dijital platform; kurumsal BT danışmanlığı, özel yazılım, ağ güvenliği ve 3D saha projelerini vitrine taşır.\n\nModüler hizmet sayfaları, yüksek Lighthouse performans skorları ve karanlık/modern teknoloji estetiği ile kurumsal müşterilere güven veren bir deneyim sunar.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Vercel, Edge SSR",
      imageUrl: "/showcase/trakyacomputing.png",
      liveUrl: "https://trakyacomputing.vercel.app/",
      featured: true,
      order: 2,
      published: true,
    },
    {
      title: "Tatlıpınar Gayrimenkul",
      slug: "tatlipinar-gayrimenkul",
      category: "Web Uygulaması",
      clientName: "Tatlıpınar Gayrimenkul (Yetki No: 3900628)",
      shortDesc:
        "Lüleburgaz ve Trakya genelinde konut, arsa, tarla ve ticari gayrimenkul portföyünü yöneten EİDS onaylı emlak platformu.",
      fullDesc:
        "T.C. Ticaret Bakanlığı EİDS onaylı yetkili emlak ofisi Tatlıpınar Gayrimenkul için geliştirilen portföy ve kurumsal vitrin uygulaması; konut, arsa, tarla ve ticari ilanların hızlı incelenmesini sağlar.\n\nGüven odaklı kurumsal kimlik, kategori bazlı portföy sunumu ve doğrudan danışman iletişim akışlarıyla dönüşüm oranlarını maksimize eder.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Vercel, EİDS Uyumlu",
      imageUrl: "/showcase/tatlipinar.png",
      liveUrl: "https://tatlipinargayrimenkul.vercel.app/",
      featured: true,
      order: 3,
      published: true,
    },
    {
      title: "Yakşi Çiftlik",
      slug: "yaksi-ciftlik",
      category: "E-Ticaret",
      clientName: "Yakşi Çiftlik — Demirköy Balaban",
      shortDesc:
        "Doğal köy yumurtası, ördek/beç yumurtası, canlı kanatlı ve kuluçka hizmetleri için ürün vitrini ve sipariş platformu.",
      fullDesc:
        "Kırklareli Demirköy Balaban Köyü'nde doğal üretim yapan Yakşi Çiftlik için tasarlanan dijital vitrin ve sipariş deneyimi; taze köy yumurtası, özel kanatlı türleri ve kuluçka hizmetlerini kullanıcı dostu bir yapıyla sunar.\n\nHızlı sayfa geçişleri, ürün kategorizasyonu ve doğrudan sipariş kanallarıyla üretici ile tüketiciyi aracısız buluşturur.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Vercel, Responsive UI",
      imageUrl: "/showcase/yaksiciftlik.png",
      liveUrl: "https://yaksiciftlik.vercel.app/",
      featured: false,
      order: 4,
      published: true,
    },
    {
      title: "Simay Yorulmaz Health & Beauty",
      slug: "simay-yorulmaz-health-beauty",
      category: "Kurumsal Web",
      clientName: "Simay Yorulmaz Beauty Studio",
      shortDesc:
        "Hydrafacial cilt bakımı, buz başlıklı lazer epilasyon ve özel estetik bakım protokolleri sunan güzellik merkezi web sitesi.",
      fullDesc:
        "Kırklareli Demirköy'de hizmet veren Simay Yorulmaz Health & Beauty için oluşturulan zarif ve yüksek hızlı kurumsal web sitesi; cilt bakımı, lazer epilasyon, jel protez tırnak ve ipek kirpik uygulamalarını detaylı şekilde tanıtır.\n\nEstetik tipografi, hizmet protokol kartları ve hızlı randevu yönlendirmesi ile modern bir dijital deneyim sunar.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Vercel, UI/UX",
      imageUrl: "/showcase/simayyorulmaz.png",
      liveUrl: "https://sy-umber.vercel.app/",
      featured: false,
      order: 5,
      published: true,
    },
    {
      title: "Meriç Koleji — Meriç Eğitim Kurumları",
      slug: "meric-koleji",
      category: "Kurumsal Web",
      clientName: "Meriç Eğitim Kurumları",
      shortDesc:
        "Edirne, Kırklareli ve Tekirdağ kampüsleriyle Anaokulu, İlkokul, Ortaokul (LGS) ve Anadolu Lisesi (YKS) eğitim portalı.",
      fullDesc:
        "Trakya genelinde üç ilde faaliyet gösteren Meriç Eğitim Kurumları için geliştirilen kapsamlı kurumsal eğitim portalı; Anaokulu, İlkokul (OKULİSTİK), Ortaokul ve Anadolu Lisesi kademelerini tek çatı altında sunar.\n\nKampüs bilgileri, akademik programlar, duyuru akışı ve veli kayıt/iletişim süreçleri yüksek performanslı Next.js altyapısıyla hayata geçirildi.",
      techStack: "Next.js, TypeScript, Tailwind CSS, Vercel, Kurumsal Portal",
      imageUrl: "/showcase/merickoleji.png",
      liveUrl: "https://merickoleji.vercel.app/",
      featured: true,
      order: 6,
      published: true,
    },
  ];

  const existingRefs = await prisma.reference.count();
  if (existingRefs === 0) {
    await prisma.reference.createMany({ data: references });
  } else {
    // Eski .svg önizleme yollarını yeni gerçek ekran görüntüsü .png yollarına güncelle
    for (const ref of references) {
      const oldSvg = ref.imageUrl.replace(/\.png$/, ".svg");
      await prisma.reference.updateMany({
        where: { slug: ref.slug, imageUrl: oldSvg },
        data: { imageUrl: ref.imageUrl },
      });
    }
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

  const existingNews = await prisma.news.count();
  if (existingNews === 0) {
    await prisma.news.createMany({ data: newsItems });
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
