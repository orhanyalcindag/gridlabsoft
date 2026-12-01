"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Mail,
  MailOpen,
  Trash2,
  CheckCheck,
  Clock,
  Inbox,
} from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useToast } from "@/components/ToastProvider";
import { cn, formatDateTimeTR } from "@/lib/utils";

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export function MessagesManager({
  initialMessages,
}: {
  initialMessages: AdminMessage[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [messages, setMessages] = useState<AdminMessage[]>(initialMessages);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialMessages[0]?.id ?? null
  );
  const [deleteTarget, setDeleteTarget] = useState<AdminMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const paramId = searchParams.get("id");
    if (paramId && messages.some((m) => m.id === paramId)) {
      setSelectedId(paramId);
    }
  }, [searchParams, messages]);

  const selectedMessage =
    messages.find((m) => m.id === selectedId) ?? messages[0] ?? null;

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const toggleRead = async (msg: AdminMessage, nextRead?: boolean) => {
    const targetState = typeof nextRead === "boolean" ? nextRead : !msg.isRead;
    try {
      const res = await fetch(`/api/contact/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isRead: targetState }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Güncellenemedi.");

      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? json.data : m))
      );
      showToast(
        targetState ? "Okundu olarak işaretlendi." : "Okunmadı olarak işaretlendi.",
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

  const handleSelectMessage = (msg: AdminMessage) => {
    setSelectedId(msg.id);
    if (!msg.isRead) {
      void toggleRead(msg, true);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/contact/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Silinemedi.");

      const remaining = messages.filter((m) => m.id !== deleteTarget.id);
      setMessages(remaining);
      if (selectedId === deleteTarget.id) {
        setSelectedId(remaining[0]?.id ?? null);
      }
      showToast("Mesaj silindi.", "success");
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            İletişim Mesajları
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Web sitesi iletişim formundan gelen mesajları inceleyin ve yönetin.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-mono bg-[#111827] border border-slate-800 text-slate-300 self-start sm:self-auto">
          Okunmamış:{" "}
          <strong className="text-[#00e676]">{unreadCount}</strong> /{" "}
          {messages.length}
        </span>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-2xl glass-card p-16 text-center">
          <Inbox className="h-10 w-10 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">
            Henüz gelen iletişim mesajı bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Message List */}
          <div className="lg:col-span-5 rounded-2xl glass-card overflow-hidden divide-y divide-slate-800/80 max-h-[70vh] overflow-y-auto">
            {messages.map((msg) => {
              const active = selectedMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelectMessage(msg)}
                  className={cn(
                    "w-full text-left p-4 transition-colors flex items-start gap-3",
                    active ? "bg-slate-800/70" : "hover:bg-slate-800/30",
                    !msg.isRead && "border-l-2 border-l-[#00e676]"
                  )}
                >
                  {msg.isRead ? (
                    <MailOpen className="h-4 w-4 text-slate-500 shrink-0 mt-1" />
                  ) : (
                    <Mail className="h-4 w-4 text-[#00e676] shrink-0 mt-1" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-sm truncate",
                          msg.isRead
                            ? "font-medium text-slate-200"
                            : "font-bold text-white"
                        )}
                      >
                        {msg.name}
                      </span>
                      {!msg.isRead && (
                        <span className="h-2 w-2 rounded-full bg-[#00e676] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate">
                      {msg.subject || "Konu belirtilmedi"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-1">
                      {msg.message}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7">
            {selectedMessage && (
              <div className="rounded-2xl glass-card p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-xl font-bold text-white">
                        {selectedMessage.subject || "Konu Belirtilmedi"}
                      </h2>
                      <span
                        className={cn(
                          "px-2.5 py-0.5 rounded-full text-[11px] font-mono border",
                          selectedMessage.isRead
                            ? "bg-slate-800 text-slate-400 border-slate-700"
                            : "bg-[#00e676]/15 text-[#00e676] border-[#00e676]/30"
                        )}
                      >
                        {selectedMessage.isRead ? "Okundu" : "Okunmadı"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">
                      <span className="font-semibold text-white">
                        {selectedMessage.name}
                      </span>{" "}
                      &lt;
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="text-[#00c6ff] hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                      &gt;
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDateTimeTR(selectedMessage.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(selectedMessage)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-900 border border-slate-800 text-slate-200 hover:border-[#00c6ff]/50 transition-colors"
                    >
                      <CheckCheck className="h-4 w-4 text-[#00c6ff]" />
                      {selectedMessage.isRead
                        ? "Okunmadı İşaretle"
                        : "Okundu İşaretle"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(selectedMessage)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-rose-500/10 border border-rose-500/25 text-rose-300 hover:bg-rose-500/20 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                      Sil
                    </button>
                  </div>
                </div>

                <div className="rounded-xl bg-[#0b1120]/80 border border-slate-800/80 p-5 text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line">
                  {selectedMessage.message}
                </div>

                <div className="flex justify-end">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(
                      selectedMessage.subject || "GridLab Software İletişim"
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676] hover:opacity-95"
                  >
                    <Mail className="h-4 w-4" />
                    E-posta ile Yanıtla
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Mesajı Sil"
        description={`"${deleteTarget?.name}" tarafından gönderilen mesajı silmek istediğinize emin misiniz?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
