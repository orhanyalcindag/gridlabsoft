"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Loader2,
  Eye,
  FileEdit,
  Calendar,
} from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { useToast } from "@/components/ToastProvider";
import { cn, formatDateTR, slugify } from "@/lib/utils";

export interface AdminNewsItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  coverImage: string | null;
  published: boolean;
  publishedAt: string;
}

const NEWS_CATEGORIES = ["Teknoloji", "Şirket Haberleri", "Sürüm Notları"];

function toDateInputValue(iso: string): string {
  try {
    return new Date(iso).toISOString().slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export function NewsManager({
  initialItems,
}: {
  initialItems: AdminNewsItem[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [items, setItems] = useState<AdminNewsItem[]>(initialItems);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [editorTab, setEditorTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminNewsItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Teknoloji",
    summary: "",
    content: "",
    coverImage: "",
    published: true,
    publishedAt: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      openCreateModal();
    }
  }, [searchParams]);

  const openCreateModal = () => {
    setEditingId(null);
    setSlugTouched(false);
    setEditorTab("write");
    setForm({
      title: "",
      slug: "",
      category: "Teknoloji",
      summary: "",
      content: "## Başlık\n\nHaber içeriğinizi buraya Markdown formatında yazabilirsiniz...",
      coverImage: "",
      published: true,
      publishedAt: new Date().toISOString().slice(0, 10),
    });
    setModalOpen(true);
  };

  const openEditModal = (item: AdminNewsItem) => {
    setEditingId(item.id);
    setSlugTouched(true);
    setEditorTab("write");
    setForm({
      title: item.title,
      slug: item.slug,
      category: item.category,
      summary: item.summary,
      content: item.content,
      coverImage: item.coverImage || "",
      published: item.published,
      publishedAt: toDateInputValue(item.publishedAt),
    });
    setModalOpen(true);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter(
      (n) =>
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q)
    );
  }, [items, search]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId ? `/api/news/${editingId}` : "/api/news";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Haber kaydedilemedi.");

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it.id === editingId ? json.data : it))
        );
        showToast("Haber güncellendi.", "success");
      } else {
        setItems((prev) => [json.data, ...prev]);
        showToast("Yeni haber oluşturuldu.", "success");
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

  const handleTogglePublished = async (item: AdminNewsItem) => {
    try {
      const res = await fetch(`/api/news/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !item.published }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Güncellenemedi.");

      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? json.data : it))
      );
      showToast(
        json.data.published ? "Haber yayınlandı." : "Haber taslağa alındı.",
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
      const res = await fetch(`/api/news/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Silinemedi.");

      setItems((prev) => prev.filter((it) => it.id !== deleteTarget.id));
      showToast("Haber silindi.", "success");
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Haber Yönetimi
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Markdown destekli blog yazıları ve şirket haberlerini yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 transition-opacity"
        >
          <Plus className="h-4 w-4" />
          Yeni Haber Ekle
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Haber ara..."
          className="w-full rounded-xl bg-[#111827] border border-slate-800 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff]"
        />
      </div>

      <div className="rounded-2xl glass-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            Haber bulunamadı.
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
                      src={item.coverImage}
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
                    </div>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-1">
                      {item.summary}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                      <Calendar className="h-3 w-3" />
                      {formatDateTR(item.publishedAt)}
                    </p>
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
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#111827] border border-slate-700/80 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white">
                {editingId ? "Haberi Düzenle" : "Yeni Haber Ekle"}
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
                    Haber Başlığı *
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    {NEWS_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Yayın Tarihi *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.publishedAt}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, publishedAt: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Özet *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.summary}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, summary: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                />
              </div>

              {/* Markdown Editor with Preview Tab */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-slate-300">
                    İçerik (Markdown Destekli) *
                  </label>
                  <div className="inline-flex rounded-lg bg-[#0b1120] p-0.5 border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setEditorTab("write")}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium",
                        editorTab === "write"
                          ? "bg-slate-800 text-white"
                          : "text-slate-400 hover:text-white"
                      )}
                    >
                      <FileEdit className="h-3.5 w-3.5 text-[#00c6ff]" />
                      Yazım
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorTab("preview")}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium",
                        editorTab === "preview"
                          ? "bg-slate-800 text-white"
                          : "text-slate-400 hover:text-white"
                      )}
                    >
                      <Eye className="h-3.5 w-3.5 text-[#00e676]" />
                      Önizleme
                    </button>
                  </div>
                </div>

                {editorTab === "write" ? (
                  <textarea
                    rows={9}
                    required
                    value={form.content}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, content: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-3 text-sm font-mono text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                ) : (
                  <div className="min-h-[216px] max-h-80 overflow-y-auto rounded-xl bg-[#0b1120] border border-slate-800 p-4 markdown-body text-sm">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {form.content || "_Önizlenecek içerik yok._"}
                    </ReactMarkdown>
                  </div>
                )}
              </div>

              <ImageUploadField
                label="Kapak Görseli"
                value={form.coverImage}
                onChange={(url) =>
                  setForm((prev) => ({ ...prev, coverImage: url }))
                }
              />

              <div className="pt-2">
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
                  {editingId ? "Değişiklikleri Kaydet" : "Haberi Oluştur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Haberi Sil"
        description={`"${deleteTarget?.title}" başlıklı haberi kalıcı olarak silmek istediğinize emin misiniz?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
