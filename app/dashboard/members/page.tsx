"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Download, QrCode, Search, Trash2, UserPlus } from "lucide-react";
import QRCodeModal from "@/components/QRCodeModal";

interface MemberRow {
  id: string;
  memberCode: string;
  fullName: string;
  email: string | null;
  whatsapp: string;
  campus: string;
  division: string;
  status: "PENDING" | "ACTIVE" | "INACTIVE";
  qrToken: string;
  _count?: { attendances: number };
}

export default function DashboardMembersPage() {
  const [members, setMembers] = useState<MemberRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedQr, setSelectedQr] = useState<MemberRow | null>(null);
  const [error, setError] = useState("");

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (statusFilter) params.set("status", statusFilter);

      const response = await fetch(`/api/members?${params.toString()}`);
      const data = (await response.json()) as {
        members?: MemberRow[];
        error?: string;
      };
      if (!response.ok) {
        setError(data.error ?? "Gagal memuat daftar anggota.");
        return;
      }
      setMembers(data.members ?? []);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, [query, statusFilter]);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  async function updateStatus(
    id: string,
    status: "PENDING" | "ACTIVE" | "INACTIVE",
  ) {
    const response = await fetch(`/api/members/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (response.ok) {
      setMembers((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m)),
      );
    }
  }

  async function deleteMember(id: string, name: string) {
    if (!confirm(`Hapus anggota ${name}?`)) return;
    const response = await fetch(`/api/members/${id}`, { method: "DELETE" });
    if (response.ok) {
      setMembers((prev) => prev.filter((m) => m.id !== id));
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-tifid-primary">
            {"// Direktori Anggota"}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-tifid-dark">
            Manajemen Anggota TIFID
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/api/members/export"
            className="inline-flex items-center gap-2 rounded-xl border border-tifid-dark/15 bg-white px-4 py-2 text-xs font-bold text-tifid-dark hover:border-tifid-primary"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </a>
          <Link
            href="/dashboard/members/new"
            className="inline-flex items-center gap-2 rounded-xl bg-tifid-primary px-4 py-2 text-xs font-bold text-tifid-deep hover:bg-tifid-accent"
          >
            <UserPlus className="h-4 w-4" />
            Tambah Anggota
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-tifid-dark/12 bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tifid-dark/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, kode anggota, kampus, atau WhatsApp..."
            className="w-full rounded-xl border border-tifid-dark/15 bg-tifid-surface/60 py-2 pl-9 pr-3 text-sm text-tifid-dark outline-none focus:border-tifid-primary focus:bg-white"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-tifid-dark/15 bg-white px-3 py-2 text-sm text-tifid-dark outline-none focus:border-tifid-primary"
        >
          <option value="">Semua Status</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="PENDING">PENDING</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-tifid-dark/12 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-tifid-dark/10 bg-tifid-surface/70 text-xs uppercase tracking-wider text-tifid-dark/70">
              <th className="px-4 py-3">Kode</th>
              <th className="px-4 py-3">Nama & Kampus</th>
              <th className="px-4 py-3">Divisi</th>
              <th className="px-4 py-3">WhatsApp</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tifid-dark/10">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-tifid-dark/60">
                  Memuat data anggota...
                </td>
              </tr>
            ) : members.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-tifid-dark/60">
                  Belum ada data anggota yang sesuai.
                </td>
              </tr>
            ) : (
              members.map((member) => (
                <tr key={member.id} className="hover:bg-tifid-surface/40">
                  <td className="px-4 py-3 font-mono text-xs font-bold text-tifid-primary">
                    {member.memberCode}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-tifid-dark">
                      {member.fullName}
                    </div>
                    <div className="text-xs text-tifid-dark/65">
                      {member.campus}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-tifid-dark/80">
                    {member.division}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-tifid-dark/80">
                    {member.whatsapp}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      aria-label={`Ubah status ${member.fullName}`}
                      value={member.status}
                      onChange={(e) =>
                        updateStatus(
                          member.id,
                          e.target.value as "PENDING" | "ACTIVE" | "INACTIVE",
                        )
                      }
                      className={`rounded-full px-2.5 py-1 text-xs font-bold outline-none ${
                        member.status === "ACTIVE"
                          ? "bg-emerald-100 text-emerald-800"
                          : member.status === "PENDING"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="ACTIVE">ACTIVE</option>
                      <option value="INACTIVE">INACTIVE</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedQr(member)}
                        title="Lihat QR Code"
                        className="rounded-lg border border-tifid-dark/15 p-1.5 text-tifid-dark hover:border-tifid-primary hover:text-tifid-primary"
                      >
                        <QrCode className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMember(member.id, member.fullName)}
                        title="Hapus anggota"
                        className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <QRCodeModal member={selectedQr} onClose={() => setSelectedQr(null)} />
    </div>
  );
}
