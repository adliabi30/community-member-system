"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Suspense, useState, type FormEvent } from "react";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [role, setRole] = useState<"admin" | "member">("admin");
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const payload =
      role === "admin"
        ? {
            mode: "admin",
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
          }
        : {
            mode: "member",
            nama: String(formData.get("nama") ?? ""),
            whatsapp: String(formData.get("whatsapp") ?? ""),
          };

    const result = await signIn("credentials", {
      redirect: false,
      ...payload,
    });

    setSubmitting(false);

    if (!result || result.error) {
      setNotice(
        role === "admin"
          ? "Email atau password pengurus tidak cocok."
          : "Data anggota belum ditemukan atau status nonaktif.",
      );
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <main className="grid-bg min-h-[calc(100vh-160px)] py-14 px-4">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-tifid-dark/15 bg-white p-7 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-tifid-primary">
            ● // Portal Akses TIFID
          </span>
          <Link
            href="/"
            className="text-xs font-semibold text-tifid-dark/60 hover:text-tifid-primary"
          >
            ← Beranda
          </Link>
        </div>

        <h1 className="text-2xl font-bold text-tifid-dark">
          Masuk ke Akun TIFID
        </h1>
        <p className="mt-1.5 text-sm text-tifid-dark/70">
          Pilih mode akses pengurus komunitas atau anggota terdaftar.
        </p>

        <div
          className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-tifid-surface p-1"
          role="tablist"
          aria-label="Jenis akun"
        >
          <button
            type="button"
            role="tab"
            aria-selected={role === "admin"}
            onClick={() => {
              setRole("admin");
              setNotice("");
            }}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              role === "admin"
                ? "bg-white text-tifid-dark shadow-sm"
                : "text-tifid-dark/65 hover:text-tifid-dark"
            }`}
          >
            Pengurus / Admin
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === "member"}
            onClick={() => {
              setRole("member");
              setNotice("");
            }}
            className={`rounded-lg py-2 text-xs font-bold transition ${
              role === "member"
                ? "bg-white text-tifid-dark shadow-sm"
                : "text-tifid-dark/65 hover:text-tifid-dark"
            }`}
          >
            Anggota TIFID
          </button>
        </div>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          {role === "admin" ? (
            <>
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-tifid-dark">
                  Email Pengurus
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="admin@tifid.id"
                  className="w-full rounded-xl border border-tifid-dark/15 bg-tifid-surface/60 px-3.5 py-2.5 text-sm text-tifid-dark outline-none focus:border-tifid-primary focus:bg-white"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-tifid-dark">
                  Kata Sandi
                </span>
                <input
                  name="password"
                  type="password"
                  required
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-xl border border-tifid-dark/15 bg-tifid-surface/60 px-3.5 py-2.5 text-sm text-tifid-dark outline-none focus:border-tifid-primary focus:bg-white"
                />
              </label>
            </>
          ) : (
            <>
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-tifid-dark">
                  Nama Lengkap Terdaftar
                </span>
                <input
                  name="nama"
                  required
                  placeholder="Nama lengkap sesuai pendaftaran"
                  className="w-full rounded-xl border border-tifid-dark/15 bg-tifid-surface/60 px-3.5 py-2.5 text-sm text-tifid-dark outline-none focus:border-tifid-primary focus:bg-white"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-tifid-dark">
                  Nomor WhatsApp Terdaftar
                </span>
                <input
                  name="whatsapp"
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-tifid-dark/15 bg-tifid-surface/60 px-3.5 py-2.5 text-sm text-tifid-dark outline-none focus:border-tifid-primary focus:bg-white"
                />
              </label>
            </>
          )}

          {notice && (
            <p
              className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
              role="status"
            >
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-tifid-primary px-4 py-3 text-sm font-extrabold text-tifid-deep transition hover:bg-tifid-accent disabled:opacity-60"
          >
            {submitting
              ? "Memverifikasi..."
              : role === "admin"
                ? "Masuk sebagai Pengurus →"
                : "Masuk ke Portal Anggota →"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-tifid-dark/70">
          Belum terdaftar di TIFID?{" "}
          <Link href="/#kontak" className="font-bold text-tifid-primary hover:underline">
            Daftar Anggota →
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="py-20 text-center text-sm">Memuat portal login...</div>}>
        <LoginFormContent />
      </Suspense>
      <Footer />
    </>
  );
}
