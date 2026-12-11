"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Send, Loader2, MapPin, Clock } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { contactSchema } from "@/lib/validations";
import type { SiteThemeId } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ContactSection({
  theme = "cyber-dark",
}: {
  theme?: SiteThemeId;
}) {
  const { showToast } = useToast();
  const isEditorial = theme === "engineering-craft";
  const isLuxury = theme === "luxury-atelier";

  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [fieldError, setFieldError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("info@gridlabsoft.com");
      setCopied(true);
      showToast("info@gridlabsoft.com panoya kopyalandı.", "success");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast("E-posta adresi kopyalanamadı.", "error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldError(null);

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const msg =
        parsed.error.issues[0]?.message || "Lütfen tüm alanları kontrol edin.";
      setFieldError(msg);
      showToast(msg, "error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Mesaj gönderilemedi.");
      }

      showToast(
        data.message || "Mesajınız başarıyla iletildi!",
        "success"
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Bir hata oluştu.";
      setFieldError(message);
      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  const cardClass = isLuxury
    ? "rounded-sm bg-white border border-[#C5A47E]/30"
    : isEditorial
      ? "rounded-xl bg-[#121317] border border-zinc-800"
      : "rounded-2xl glass-card";

  const inputClass = isLuxury
    ? "w-full rounded-sm bg-[#FAF6F3] border border-[#C5A47E]/35 px-4 py-2.5 text-sm text-[#141414] placeholder:text-[#5A5552]/70 focus:outline-none focus:border-[#141414] transition-colors"
    : isEditorial
      ? "w-full rounded-lg bg-[#09090b] border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
      : "w-full rounded-xl bg-[#0b1120]/90 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff] transition-colors";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Left Info Cards */}
      <div className="lg:col-span-2 space-y-5">
        <div
          onClick={handleCopyEmail}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCopyEmail();
            }
          }}
          className={cn(
            "group cursor-pointer p-6 transition-all",
            cardClass,
            isLuxury
              ? "hover:border-[#141414]"
              : isEditorial
                ? "hover:border-zinc-600"
                : "hover:border-[#00c6ff]/50"
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <div
              className={cn(
                "h-11 w-11 border flex items-center justify-center",
                isLuxury
                  ? "rounded-sm bg-[#FAF6F3] border-[#C5A47E]/35"
                  : isEditorial
                    ? "rounded-xl bg-zinc-900 border-zinc-800"
                    : "rounded-xl bg-gradient-to-br from-[#00c6ff]/20 to-[#00e676]/20 border-slate-700"
              )}
            >
              <Mail
                className={cn(
                  "h-5 w-5",
                  isLuxury
                    ? "text-[#A8865E]"
                    : isEditorial
                      ? "text-blue-400"
                      : "text-[#00c6ff]"
                )}
                strokeWidth={1.5}
              />
            </div>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-xs px-2.5 py-1 border",
                isLuxury
                  ? "rounded-sm bg-[#FAF6F3] border-[#C5A47E]/35 text-[#5A5552] group-hover:text-[#141414]"
                  : "font-mono rounded-lg bg-zinc-900 border-zinc-800 text-zinc-300 group-hover:text-white"
              )}
            >
              {copied ? (
                <>
                  <Check
                    className={cn(
                      "h-3.5 w-3.5",
                      isLuxury
                        ? "text-[#141414]"
                        : isEditorial
                          ? "text-emerald-400"
                          : "text-[#00e676]"
                    )}
                  />
                  Kopyalandı
                </>
              ) : (
                <>
                  <Copy
                    className={cn(
                      "h-3.5 w-3.5",
                      isLuxury
                        ? "text-[#A8865E]"
                        : isEditorial
                          ? "text-blue-400"
                          : "text-[#00c6ff]"
                    )}
                  />
                  Tek Tıkla Kopyala
                </>
              )}
            </span>
          </div>
          <h3
            className={cn(
              "mt-4 text-xs uppercase tracking-[0.16em]",
              isLuxury ? "text-[#A8865E]" : "font-medium text-zinc-400"
            )}
          >
            Doğrudan E-posta
          </h3>
          <p
            className={cn(
              "mt-1 text-lg font-semibold",
              isLuxury ? "text-[#141414] font-serif-luxury text-xl" : "text-white font-mono"
            )}
          >
            info@gridlabsoft.com
          </p>
        </div>

        <div className={cn("p-6 space-y-4", cardClass)}>
          <div className="flex items-start gap-3.5">
            <Clock
              className={cn(
                "h-5 w-5 shrink-0 mt-0.5",
                isLuxury
                  ? "text-[#A8865E]"
                  : isEditorial
                    ? "text-blue-400"
                    : "text-[#00e676]"
              )}
              strokeWidth={1.5}
            />
            <div>
              <h4
                className={cn(
                  "text-sm font-semibold",
                  isLuxury ? "text-[#141414]" : "text-white"
                )}
              >
                Hızlı Geri Dönüş
              </h4>
              <p
                className={cn(
                  "text-xs mt-1 leading-relaxed",
                  isLuxury ? "text-[#5A5552]" : "text-zinc-400"
                )}
              >
                Tüm proje talepleri ve teknik danışmanlık mesajlarına iş
                günlerinde ortalama 4 saat içinde yanıt veriyoruz.
              </p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-start gap-3.5 pt-3 border-t",
              isLuxury ? "border-[#C5A47E]/25" : "border-zinc-800/70"
            )}
          >
            <MapPin
              className={cn(
                "h-5 w-5 shrink-0 mt-0.5",
                isLuxury
                  ? "text-[#A8865E]"
                  : isEditorial
                    ? "text-zinc-300"
                    : "text-[#00c6ff]"
              )}
              strokeWidth={1.5}
            />
            <div>
              <h4
                className={cn(
                  "text-sm font-semibold",
                  isLuxury ? "text-[#141414]" : "text-white"
                )}
              >
                Uzaktan &amp; Yerinde Çalışma
              </h4>
              <p
                className={cn(
                  "text-xs mt-1 leading-relaxed",
                  isLuxury ? "text-[#5A5552]" : "text-zinc-400"
                )}
              >
                Türkiye ve Avrupa genelindeki kurumlara uçtan uca yazılım
                mühendisliği hizmeti sunuyoruz.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Contact Form */}
      <form
        onSubmit={handleSubmit}
        className={cn("lg:col-span-3 p-6 sm:p-8 space-y-5", cardClass)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className={cn(
                "block text-xs font-medium mb-1.5",
                isLuxury ? "text-[#141414] uppercase tracking-[0.12em]" : "text-zinc-300"
              )}
            >
              Ad Soyad *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Adınız Soyadınız"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className={cn(
                "block text-xs font-medium mb-1.5",
                isLuxury ? "text-[#141414] uppercase tracking-[0.12em]" : "text-zinc-300"
              )}
            >
              E-posta Adresi *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="ornek@sirketiniz.com"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className={cn(
              "block text-xs font-medium mb-1.5",
              isLuxury ? "text-[#141414] uppercase tracking-[0.12em]" : "text-zinc-300"
            )}
          >
            Konu (Opsiyonel)
          </label>
          <input
            id="contact-subject"
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Kurumsal Web, SaaS Geliştirme, Teklif Talebi..."
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className={cn(
              "block text-xs font-medium mb-1.5",
              isLuxury ? "text-[#141414] uppercase tracking-[0.12em]" : "text-zinc-300"
            )}
          >
            Mesajınız *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Projenizden, hedeflerinizden ve zaman planınızdan kısaca bahsedin..."
            className={cn(inputClass, "resize-y")}
          />
        </div>

        {fieldError && (
          <p className="text-xs text-rose-600 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
            {fieldError}
          </p>
        )}

        <div className="flex items-center justify-between gap-4 pt-1">
          <span
            className={cn(
              "text-xs",
              isLuxury ? "text-[#5A5552]" : "text-zinc-500"
            )}
          >
            Verileriniz gizlilik ilkelerimiz kapsamında korunur.
          </span>
          <button
            type="submit"
            disabled={loading}
            className={cn(
              "inline-flex items-center gap-2 px-6 py-3 font-semibold disabled:opacity-60 transition-all",
              isLuxury
                ? "rounded-sm bg-[#141414] text-[#FAF6F3] hover:bg-[#141414]/90 text-xs uppercase tracking-[0.18em] py-3.5"
                : isEditorial
                  ? "rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-sm"
                  : "rounded-xl text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 shadow-neon-blue text-sm"
            )}
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Gönderiliyor...
              </>
            ) : (
              <>
                Mesajı Gönder
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
