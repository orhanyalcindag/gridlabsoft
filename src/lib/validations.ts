import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Geçerli bir e-posta adresi giriniz."),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır."),
});

const optionalUrlOrPath = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val === "" || val === null ? undefined : val))
  .refine(
    (val) =>
      !val ||
      val.startsWith("/") ||
      val.startsWith("http://") ||
      val.startsWith("https://"),
    "Geçerli bir URL veya yerel dosya yolu (/...) giriniz."
  );

export const referenceSchema = z.object({
  title: z.string().trim().min(2, "Proje başlığı en az 2 karakter olmalıdır."),
  slug: z
    .string()
    .trim()
    .min(2, "Slug en az 2 karakter olmalıdır.")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug sadece küçük harf, rakam ve tire (-) içerebilir."
    ),
  category: z.string().trim().min(2, "Kategori seçiniz."),
  clientName: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v === "" ? null : v ?? null)),
  shortDesc: z
    .string()
    .trim()
    .min(10, "Kısa açıklama en az 10 karakter olmalıdır."),
  fullDesc: z
    .string()
    .trim()
    .min(20, "Detaylı açıklama en az 20 karakter olmalıdır."),
  techStack: z.string().trim().min(2, "En az bir teknoloji giriniz."),
  imageUrl: optionalUrlOrPath,
  liveUrl: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v === "" || v === null ? undefined : v))
    .refine(
      (val) => !val || val.startsWith("http://") || val.startsWith("https://"),
      "Canlı URL http:// veya https:// ile başlamalıdır."
    ),
  featured: z.boolean().default(false),
  order: z.coerce.number().int().min(0).default(0),
  published: z.boolean().default(true),
});

export const newsSchema = z.object({
  title: z.string().trim().min(3, "Haber başlığı en az 3 karakter olmalıdır."),
  slug: z
    .string()
    .trim()
    .min(2, "Slug en az 2 karakter olmalıdır.")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug sadece küçük harf, rakam ve tire (-) içerebilir."
    ),
  category: z.string().trim().min(2, "Kategori seçiniz."),
  summary: z.string().trim().min(10, "Özet en az 10 karakter olmalıdır."),
  content: z.string().trim().min(20, "İçerik en az 20 karakter olmalıdır."),
  coverImage: optionalUrlOrPath,
  published: z.boolean().default(true),
  publishedAt: z
    .string()
    .optional()
    .transform((v) => (v ? new Date(v) : new Date())),
});

export const announcementSchema = z.object({
  title: z.string().trim().min(3, "Duyuru başlığı en az 3 karakter olmalıdır."),
  content: z
    .string()
    .trim()
    .min(5, "Duyuru içeriği en az 5 karakter olmalıdır."),
  type: z.enum(["INFO", "UPDATE", "CAMPAIGN", "URGENT"]).default("INFO"),
  isPinned: z.boolean().default(false),
  showBanner: z.boolean().default(false),
  expiresAt: z
    .string()
    .optional()
    .nullable()
    .transform((v) => (v && v.trim() !== "" ? new Date(v) : null)),
  published: z.boolean().default(true),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Ad soyad en az 2 karakter olmalıdır.").max(120),
  email: z.string().trim().email("Geçerli bir e-posta adresi giriniz."),
  subject: z
    .string()
    .trim()
    .max(200)
    .optional()
    .nullable()
    .transform((v) => (v === "" ? null : v ?? null)),
  message: z
    .string()
    .trim()
    .min(10, "Mesajınız en az 10 karakter olmalıdır.")
    .max(5000, "Mesajınız en fazla 5000 karakter olabilir."),
});
