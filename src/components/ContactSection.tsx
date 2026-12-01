"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Send, Loader2, MapPin, Clock } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { contactSchema } from "@/lib/validations";

export function ContactSection() {
  const { showToast } = useToast();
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
          className="group cursor-pointer rounded-2xl glass-card p-6 hover:border-[#00c6ff]/50 transition-all"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#00c6ff]/20 to-[#00e676]/20 border border-slate-700 flex items-center justify-center">
              <Mail className="h-5 w-5 text-[#00c6ff]" />
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 group-hover:text-white">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#00e676]" />
                  Kopyalandı
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#00c6ff]" />
                  Tek Tıkla Kopyala
                </>
              )}
            </span>
          </div>
          <h3 className="mt-4 text-sm font-medium text-slate-400">
            Doğrudan E-posta
          </h3>
          <p className="mt-1 text-lg font-semibold text-white font-mono">
            info@gridlabsoft.com
          </p>
        </div>

        <div className="rounded-2xl glass-card p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <Clock className="h-5 w-5 text-[#00e676] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">
                Hızlı Geri Dönüş
              </h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Tüm proje talepleri ve teknik danışmanlık mesajlarına iş
                günlerinde ortalama 4 saat içinde yanıt veriyoruz.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 pt-3 border-t border-slate-800/70">
            <MapPin className="h-5 w-5 text-[#00c6ff] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-semibold text-white">
                Uzaktan & Global Çalışma
              </h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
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
        className="lg:col-span-3 rounded-2xl glass-card p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium text-slate-300 mb-1.5"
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
              className="w-full rounded-xl bg-[#0b1120]/90 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff] transition-colors"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium text-slate-300 mb-1.5"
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
              className="w-full rounded-xl bg-[#0b1120]/90 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff] transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Konu (Opsiyonel)
          </label>
          <input
            id="contact-subject"
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Kurumsal Web, SaaS Geliştirme, Teklif Talebi..."
            className="w-full rounded-xl bg-[#0b1120]/90 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium text-slate-300 mb-1.5"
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
            className="w-full rounded-xl bg-[#0b1120]/90 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff] transition-colors resize-y"
          />
        </div>

        {fieldError && (
          <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
            {fieldError}
          </p>
        )}

        <div className="flex items-center justify-between gap-4 pt-1">
          <span className="text-xs text-slate-500">
            Verileriniz gizlilik ilkelerimiz kapsamında korunur.
          </span>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 disabled:opacity-60 transition-all shadow-neon-blue"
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
