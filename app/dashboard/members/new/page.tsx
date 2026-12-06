"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import ImageUpload from "@/components/ImageUpload";

const divisions = [
  "Software & App Development",
  "Riset AI & Data Science",
  "Cloud, Jaringan & Cyber Security",
  "Edukasi, Media & Kemitraan",
];

export default function NewMemberPage() {
  const router = useRouter();
  const [avatarUrl, setAvatarUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: String(formData.get("fullName") ?? ""),
          email: String(formData.get("email") ?? ""),
          whatsapp: String(formData.get("whatsapp") ?? ""),
          campus: String(formData.get("campus") ?? ""),
          major: String(formData.get("major") ?? ""),
          division: String(formData.get("division") ?? ""),
          status: String(formData.get("status") ?? "ACTIVE"),
          bio: String(formData.get("bio") ?? ""),
          avatarUrl,
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error ?? "Gagal menambahkan anggota.");
        return;
      }

      router.push("/dashboard/members");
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
          href="/dashboard/members"
          className="text-xs font-bold text-tifid-primary hover:underline"
        >
          ← Kembali ke Daftar Anggota
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-tifid-dark">
          Tambah Anggota Baru
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">Nama Lengkap</span>
            <input
              name="fullName"
              required
              placeholder="Nama lengkap"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Nomor WhatsApp
            </span>
            <input
              name="whatsapp"
              type="tel"
              required
              placeholder="08xxxxxxxxxx"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Email (Opsional)
            </span>
            <input
              name="email"
              type="email"
              placeholder="anggota@kampus.ac.id"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Status Keanggotaan
            </span>
            <select
              name="status"
              defaultValue="ACTIVE"
              className="w-full rounded-xl border border-tifid-dark/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            >
              <option value="ACTIVE">ACTIVE</option>
              <option value="PENDING">PENDING</option>
              <option value="INACTIVE">INACTIVE</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">Asal Kampus</span>
            <input
              name="campus"
              required
              placeholder="Contoh: Universitas Indonesia"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-bold text-tifid-dark">
              Jurusan (Opsional)
            </span>
            <input
              name="major"
              placeholder="Teknik Informatika"
              className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-tifid-dark">Divisi Minat</span>
          <select
            name="division"
            required
            defaultValue={divisions[0]}
            className="w-full rounded-xl border border-tifid-dark/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          >
            {divisions.map((div) => (
              <option key={div} value={div}>
                {div}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-bold text-tifid-dark">
            Catatan / Minat Belajar
          </span>
          <textarea
            name="bio"
            rows={3}
            placeholder="Fokus keahlian atau catatan pengurus..."
            className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          />
        </label>

        <ImageUpload
          label="Foto Profil Anggota (Opsional)"
          value={avatarUrl}
          onChange={setAvatarUrl}
        />

        {error && (
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Link
            href="/dashboard/members"
            className="rounded-xl border border-tifid-dark/15 px-4 py-2.5 text-sm font-semibold text-tifid-dark hover:bg-tifid-surface"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-tifid-primary px-5 py-2.5 text-sm font-bold text-tifid-deep hover:bg-tifid-accent disabled:opacity-60"
          >
            {submitting ? "Menyimpan..." : "Simpan Anggota"}
          </button>
        </div>
      </form>
    </div>
  );
}
