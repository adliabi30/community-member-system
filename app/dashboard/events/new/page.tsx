"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import ImageUpload from "@/components/ImageUpload";

export default function NewEventPage() {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: String(formData.get("title") ?? ""),
          label: String(formData.get("label") ?? "Workshop"),
          scheduleText: String(formData.get("scheduleText") ?? ""),
          location: String(formData.get("location") ?? ""),
          eventDate: String(formData.get("eventDate") ?? ""),
          capacity: formData.get("capacity") ? Number(formData.get("capacity")) : null,
          description: String(formData.get("description") ?? ""),
          isOpen: formData.get("isOpen") === "on",
          imageUrl,
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Gagal membuat event.");
        return;
      }

      router.push("/dashboard/events");
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/dashboard/events"
          className="text-xs font-bold text-tifid-primary hover:underline"
        >
          ← Kembali ke Daftar Event
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-tifid-dark">
          Buat Event Komunitas Baru
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm"
      >
        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-tifid-dark">Judul Event</span>
          <input
            name="title"
            required
            placeholder="Contoh: Bedah Arsitektur Next.js & Prisma"
            className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">Label Sesi</span>
            <input
              name="label"
              defaultValue="Live Lab • Gratis"
              required
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Teks Jadwal
            </span>
            <input
              name="scheduleText"
              required
              placeholder="Sabtu, 20:00 WIB"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Tanggal & Waktu
            </span>
            <input
              name="eventDate"
              type="datetime-local"
              required
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Kapasitas Peserta (Opsional)
            </span>
            <input
              name="capacity"
              type="number"
              min={1}
              placeholder="100"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-tifid-dark">Lokasi / Link</span>
          <input
            name="location"
            defaultValue="Online (Discord Stage TIFID)"
            required
            className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-tifid-dark">Deskripsi</span>
          <textarea
            name="description"
            rows={4}
            required
            placeholder="Materi yang akan dibahas dan target peserta..."
            className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          />
        </label>

        <ImageUpload
          label="Banner Event (Opsional)"
          value={imageUrl}
          onChange={setImageUrl}
        />

        <label className="flex items-center gap-2 text-sm font-medium text-tifid-dark">
          <input type="checkbox" name="isOpen" defaultChecked />
          <span>Buka pendaftaran peserta</span>
        </label>

        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Link
            href="/dashboard/events"
            className="rounded-xl border border-tifid-dark/15 px-4 py-2.5 text-sm font-semibold text-tifid-dark hover:bg-tifid-surface"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-tifid-primary px-5 py-2.5 text-sm font-bold text-tifid-deep hover:bg-tifid-accent disabled:opacity-60"
          >
            {submitting ? "Menyimpan..." : "Simpan Event"}
          </button>
        </div>
      </form>
    </div>
  );
}
