"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  Pin,
  Radio,
  X,
  Loader2,
  Calendar,
} from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/ToastProvider";
import { cn, formatDateTR, getAnnouncementMeta } from "@/lib/utils";

export interface AdminAnnouncement {
  id: string;
  title: string;
  content: string;
  type: string;
  isPinned: boolean;
  showBanner: boolean;
  expiresAt: string | null;
  published: boolean;
  createdAt: string;
}

const TYPES = [
  { value: "INFO", label: "Duyuru (INFO)" },
  { value: "UPDATE", label: "Güncelleme (UPDATE)" },
  { value: "CAMPAIGN", label: "Kampanya (CAMPAIGN)" },
  { value: "URGENT", label: "Önemli (URGENT)" },
];

export function AnnouncementsManager({
  initialItems,
}: {
  initialItems: AdminAnnouncement[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [items, setItems] = useState<AdminAnnouncement[]>(initialItems);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminAnnouncement | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({
    title: "",
    content: "",
    type: "INFO",
    isPinned: false,
    showBanner: false,
    expiresAt: "",
    published: true,
  });

  useEffect(() => {
    if (searchParams.get("new") === "1") {
      openCreateModal();
    }
  }, [searchParams]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      content: "",
      type: "INFO",
      isPinned: false,
      showBanner: false,
      expiresAt: "",
      published: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (item: AdminAnnouncement) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      content: item.content,
      type: item.type,
      isPinned: item.isPinned,
      showBanner: item.showBanner,
      expiresAt: item.expiresAt
        ? new Date(item.expiresAt).toISOString().slice(0, 16)
        : "",
      published: item.published,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/announcements/${editingId}`
        : "/api/announcements";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Duyuru kaydedilemedi.");

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it.id === editingId ? json.data : it))
        );
        showToast("Duyuru güncellendi.", "success");
      } else {
        setItems((prev) => [json.data, ...prev]);
        showToast("Yeni duyuru oluşturuldu.", "success");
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

  const handleQuickToggle = async (
    item: AdminAnnouncement,
    field: "published" | "showBanner" | "isPinned"
  ) => {
    try {
      const res = await fetch(`/api/announcements/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !item[field] }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Güncellenemedi.");

      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? json.data : it))
      );
      showToast("Duyuru ayarı güncellendi.", "info");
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
      const res = await fetch(`/api/announcements/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Silinemedi.");

      setItems((prev) => prev.filter((it) => it.id !== deleteTarget.id));
      showToast("Duyuru silindi.", "success");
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
            Duyuru Yönetimi
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Üst duyuru bandını, sabitlenmiş bildirimleri ve bitiş tarihlerini
            yönetin.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95 transition-opacity"
        >
          <Plus className="h-4 w-4" />
          Yeni Duyuru Ekle
        </button>
      </div>

      <div className="rounded-2xl glass-card overflow-hidden">
        {items.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            Henüz duyuru oluşturulmamış.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {items.map((item) => {
              const meta = getAnnouncementMeta(item.type);
              return (
                <div
                  key={item.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-800/20 transition-colors"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      {item.showBanner && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#00c6ff]/15 text-[#00c6ff] border border-[#00c6ff]/30">
                          <Radio className="h-3 w-3" />
                          Üst Bant Aktif
                        </span>
                      )}
                      {item.isPinned && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#00e676]/15 text-[#00e676] border border-[#00e676]/30">
                          <Pin className="h-3 w-3" />
                          Sabit
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">
                      {item.content}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Oluşturulma: {formatDateTR(item.createdAt)}
                      </span>
                      {item.expiresAt && (
                        <span>Bitiş: {formatDateTR(item.expiresAt)}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleQuickToggle(item, "showBanner")}
                      className={cn(
                        "px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                        item.showBanner
                          ? "bg-[#00c6ff]/15 text-[#00c6ff] border-[#00c6ff]/35"
                          : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                      )}
                    >
                      Bant
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickToggle(item, "isPinned")}
                      className={cn(
                        "px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                        item.isPinned
                          ? "bg-amber-500/15 text-amber-300 border-amber-500/35"
                          : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                      )}
                    >
                      Sabitle
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickToggle(item, "published")}
                      className={cn(
                        "px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors",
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
              );
            })}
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
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111827] border border-slate-700/80 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-xl font-bold text-white">
                {editingId ? "Duyuruyu Düzenle" : "Yeni Duyuru Ekle"}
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
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Duyuru Başlığı *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Duyuru Türü *
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, type: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                  >
                    {TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Bitiş Tarihi (Opsiyonel)
                  </label>
                  <input
                    type="datetime-local"
                    value={form.expiresAt}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, expiresAt: e.target.value }))
                    }
                    className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00c6ff]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Duyuru İçeriği *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.content}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, content: e.target.value }))
                  }
                  className="w-full rounded-xl bg-[#0b1120] border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00c6ff]"
                />
              </div>

              <div className="space-y-2.5 pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={form.showBanner}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        showBanner: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-[#00c6ff]"
                  />
                  Üst Duyuru Bandında Göster (showBanner)
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
                  <input
                    type="checkbox"
                    checked={form.isPinned}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        isPinned: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-slate-700 bg-slate-900 accent-[#00e676]"
                  />
                  Üstte Sabitle (isPinned)
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer text-sm text-slate-200">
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
                  {editingId ? "Değişiklikleri Kaydet" : "Duyuruyu Oluştur"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Duyuruyu Sil"
        description={`"${deleteTarget?.title}" duyurusunu kalıcı olarak silmek istediğinize emin misiniz?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
