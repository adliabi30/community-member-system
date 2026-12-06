"use client";

import { useState, type ChangeEvent } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function ImageUpload({
  value,
  onChange,
  label = "Unggah Gambar",
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setError(data.error ?? "Gagal mengunggah gambar.");
        return;
      }

      onChange(data.url);
    } catch {
      setError("Terjadi kesalahan jaringan saat mengunggah gambar.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-sm font-semibold text-tifid-dark">{label}</span>
      {value ? (
        <div className="relative inline-block overflow-hidden rounded-xl border border-tifid-dark/15 bg-white p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview gambar"
            className="h-32 w-48 rounded-lg object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Hapus gambar"
            className="absolute right-3 top-3 rounded-full bg-tifid-deep/80 p-1 text-white hover:bg-tifid-deep"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-tifid-primary/35 bg-white/70 px-4 py-6 text-center transition hover:border-tifid-primary hover:bg-white">
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin text-tifid-primary" />
          ) : (
            <ImagePlus className="h-6 w-6 text-tifid-primary" />
          )}
          <span className="mt-2 text-xs font-medium text-tifid-dark/80">
            {uploading
              ? "Mengunggah..."
              : "Pilih gambar (JPG, PNG, WEBP maks. 2 MB)"}
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      )}
      {error && <p className="text-xs text-rose-600">{error}</p>}
    </div>
  );
}
