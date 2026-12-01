# GridLab Software (`gridlabsoft.com`) — Kurumsal Web Sitesi & CMS

GridLab Software için geliştirilmiş koyu temalı (dark mode) kurumsal web sitesi ve `/admin` yönetim paneli.

## Teknoloji Yığını
- **Framework:** Next.js 15 (App Router) + TypeScript
- **Stil & UI:** Tailwind CSS + Lucide React
- **Veritabanı & ORM:** Prisma ORM + SQLite (production'da PostgreSQL'e tek satırda geçilebilir)
- **Kimlik Doğrulama:** `bcryptjs` + HTTP-only Cookie tabanlı JWT (`jose`) + `middleware.ts`
- **Doğrulama:** Zod
- **Markdown:** `react-markdown` + `remark-gfm`

## Hızlı Kurulum

1. Ortam değişkenlerini hazırlayın (`.env.example` dosyasını `.env` olarak kopyalayabilirsiniz):
```bash
cp .env.example .env
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Veritabanını oluşturun ve örnek verileri (seed) yükleyin:
```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

4. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```
Tarayıcıdan `http://localhost:3000` adresini açın.

## Yönetim Paneli (`/admin`)
- Giriş Adresi: `http://localhost:3000/admin/login`
- Varsayılan Admin Bilgileri (`.env` içinden değiştirilebilir):
  - **E-posta:** `admin@gridlabsoft.com`
  - **Şifre:** `GridLab2026!`

### Modüller
- **Dashboard (`/admin`):** Özet istatistikler, hızlı ekleme kısayolları ve son 5 iletişim mesajı.
- **Referanslar (`/admin/references`):** Proje ekleme, düzenleme, kategori/yayın durumu, dosya yükleme (`/api/upload`) veya harici URL desteği.
- **Haberler (`/admin/news`):** Markdown yazım/önizleme editörü ile haber/blog yönetimi.
- **Duyurular (`/admin/announcements`):** Tür rozetli (`INFO`, `UPDATE`, `CAMPAIGN`, `URGENT`), üst duyuru bandı (`showBanner`), sabitleme (`isPinned`) ve bitiş tarihi (`expiresAt`) yönetimi.
- **Mesajlar (`/admin/messages`):** İletişim formundan gelen mesajları okuma, okundu/okunmadı işaretleme ve silme.

## Logo Özelleştirme
Varsayılan olarak özel SVG altıgen `< >` amblemi ve tipografik GridLab logosu kullanılır. `/public/logo.png` veya `/public/icon.png` dosyası eklendiğinde arayüz otomatik olarak bu görseli kullanır.

## Production & PostgreSQL Geçişi
`prisma/schema.prisma` dosyasında:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```
şeklinde tek satırı güncelleyip `DATABASE_URL` değişkenini PostgreSQL bağlantı adresinizle değiştirmeniz yeterlidir.

## Production Build
```bash
npm run build
npm run start
```
