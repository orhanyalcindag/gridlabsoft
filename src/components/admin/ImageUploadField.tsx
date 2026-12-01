"use client";

import React, { useRef, useState } from "react";
import { Upload, Link as LinkIcon, Loader2, Trash2 } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { useToast } from "@/components/ToastProvider";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
}

export function ImageUploadField({
  label,
  value,
  onChange,
}: ImageUploadFieldProps) {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Görsel yüklenemedi.");
      }

      onChange(data.url);
      showToast("Görsel başarıyla yüklendi.", "success");
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Görsel yükleme hatası.",
        "error"
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-medium text-slate-300">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <LinkIcon className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... veya /uploads/..."
            className="w-full rounded-xl bg-[#0b1120]/90 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00c6ff]"
          />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 disabled:opacity-60 transition-colors shrink-0"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Yükleniyor...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 text-[#00c6ff]" />
              Dosya Yükle
            </>
          )}
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
            title="Görseli temizle"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {value && (
        <div className="relative h-40 w-full rounded-xl overflow-hidden border border-slate-800 bg-[#0b1120]">
          <SafeImage
            src={value}
            alt="Önizleme"
            fallbackLabel="Görsel Önizleme"
            className="h-full w-full"
          />
        </div>
      )}
    </div>
  );
}
