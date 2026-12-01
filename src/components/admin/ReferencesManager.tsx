"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Star,
  ExternalLink,
  X,
  Loader2,
} from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/ToastProvider";
import { cn, parseTechStack, slugify } from "@/lib/utils";

export interface AdminReference {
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
  order: number;
  published: boolean;
  createdAt: string;
}

const CATEGORIES = ["Kurumsal Web", "Web Uygulaması", "E-Ticaret", "SaaS"];

const EMPTY_FORM = {
  title: "",
  slug: "",
  category: "Kurumsal Web",
  clientName: "",
  shortDesc: "",
  fullDesc: "",
  techStack: "Next.js, TypeScript, Tailwind CSS",
  imageUrl: "",
  liveUrl: "",
  featured: false,
  order: 0,
  published: true,
};

export function ReferencesManager({
  initialItems,
}: {
  initialItems: AdminReference[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [items, setItems] = useState<AdminReference[]>(initialItems);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Tümü");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<AdminReference | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      openCreateModal();
    }
  }, [searchParams]);

  const openCreateModal = () => {
    setEditingId(null);
    setSlugTouched(false);
    setForm({ ...EMPTY_FORM, order: items.length + 1 });
    setModalOpen(true);
  };

  const openEditModal = (item: AdminReference) => {
    setEditingId(item.id);
    setSlugTouched(true);
    setForm({
      title: item.title,
      slug: item.slug,
      category: item.category,
      clientName: item.clientName || "",
      shortDesc: item.shortDesc,
      fullDesc: item.fullDesc,
      techStack: item.techStack,
      imageUrl: item.imageUrl || "",
      liveUrl: item.liveUrl || "",
      featured: item.featured,
      order: item.order,
      published: item.published,
    });
    setModalOpen(true);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const catOk =
        categoryFilter === "Tümü" || item.category === categoryFilter;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.clientName || "").toLowerCase().includes(q) ||
        item.techStack.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [items, search, categoryFilter]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/references/${editingId}`
        : "/api/references";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Referans kaydedilemedi.");
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it.id === editingId ? json.data : it))
        );
        showToast("Referans güncellendi.", "success");
      } else {
        setItems((prev) => [json.data, ...prev]);
        showToast("Yeni referans eklendi.", "success");
      }

      setModalOpen(false);
      router.refresh();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Bir hata oluştu.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item: AdminReference) => {
    try {
      const res = await fetch(`/api/references/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !item.published }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Durum güncellenemedi.");

      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? json.data : it))
      );
      showToast(
        json.data.published ? "Referans yayına alındı." : "Referans taslağa çekildi.",
        "info"
      );
      router.refresh();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Güncelleme hatası.",
        "error"
      );
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/references/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Silinemedi.");

      setItems((prev) => prev.filter((it) => it.id !== deleteTarget.id));
      showToast("Referans silindi.", "success");
      setDeleteTarget(null);
      router.refresh();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Silme hatası.",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Referans Yönetimi
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Portföy projelerini ekleyin, düzenleyin veya yayından kaldırın.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 transition-opacity"
        >
          <Plus className="h-4 w-4" />
          Yeni Referans Ekle
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {["Tümü", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors",
                categoryFilter === cat
                  ? "bg-[#00c6ff]/15 text-[#00c6ff] border-[#00c6ff]/40"
                  : "bg-[#111827] text-slate-400 border-slate-800 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Proje, müşteri veya teknoloji ara..."
            className="w-full rounded-xl bg-[#111827] border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff]"
          />
        </div>
      </div>

      {/* List */}
      <div className="rounded-2xl glass-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            Kriterlere uygun referans bulunamadı.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-800/20 transition-colors"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="h-16 w-24 rounded-xl overflow-hidden border border-slate-800 shrink-0">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackLabel={item.category}
                      className="h-full w-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white truncate">
                        {item.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#00c6ff]/10 text-[#00c6ff] border border-[#00c6ff]/25">
                        {item.category}
                      </span>
                      {item.featured && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          <Star className="h-3 w-3" />
                          Öne Çıkan
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-1">
                      {item.clientName ? `${item.clientName} • ` : ""}
                      {item.shortDesc}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {parseTechStack(item.techStack)
                        .slice(0, 4)
                        .map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                          >
                            {t}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                  <button
                    type="button"
                    onClick={() => handleTogglePublished(item)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                      item.published
                        ? "bg-[#00e676]/15 text-[#00e676] border-[#00e676]/30"
                        : "bg-slate-800 text-slate-400 border-slate-700"
                    )}
                  >
                    {item.published ? "Yayında" : "Taslak"}
                  </button>

                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                      title="Canlı siteyi aç"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#00c6ff] hover:border-[#00c6ff]/40 transition-colors"
                    aria-label="Düzenle"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-rose-400 hover:border-rose-500/40 transition-colors"
                    aria-label="Sil"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#111827] border border-slate-700/80 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white">
                {editingId ? "Referansı Düzenle" : "Yeni Referans Ekle"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Proje Başlığı *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: val,
                        slug: slugTouched ? prev.slug : slugify(val),
                      }));
                    }}
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setForm((prev) => ({
                        ...prev,
                        slug: slugify(e.target.value),
                      }));
                    }}
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Kategori *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Müşteri Adı
                  </label>
                  <input
                    type="text"
                    value={form.clientName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, clientName: e.target.value }))
                    }
                    placeholder="Opsiyonel"
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Sıra Numarası
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.order}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        order: Number(e.target.value) || 0,
                      }))
                    }
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Kısa Açıklama *
                </label>
                <input
                  type="text"
                  required
                  value={form.shortDesc}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, shortDesc: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Detaylı Proje Açıklaması *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.fullDesc}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullDesc: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Teknoloji Etiketleri (virgülle ayırın) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.techStack}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, techStack: e.target.value }))
                    }
                    placeholder="Next.js, TypeScript, Tailwind CSS"
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Canlı Site URL
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
                    }
                    placeholder="https://ornekproje.com"
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Proje Görseli (Dosya Yükle veya URL Gir)"
                value={form.imageUrl}
                onChange={(url) =>
                  setForm((prev) => ({ ...prev, imageUrl: url }))
                }
              />

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, featured: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-[#00c6ff]"
                  />
                  Öne Çıkan Proje
                </label>

                <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        published: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-[#00e676]"
                  />
                  Yayında Göster
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-800 text-slate-300 hover:text-white"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingId ? "Değişiklikleri Kaydet" : "Referansı Oluştur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Referansı Sil"
        description={`"${deleteTarget?.title}" projesini kalıcı olarak silmek istediğinize emin misiniz?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
