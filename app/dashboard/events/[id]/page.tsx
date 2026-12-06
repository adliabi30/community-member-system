"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, QrCode, UserCheck } from "lucide-react";

interface AttendanceRecord {
  id: string;
  status: string;
  checkedInAt: string;
  member: {
    id: string;
    memberCode: string;
    fullName: string;
    campus: string;
    division: string;
  };
}

interface EventDetail {
  id: string;
  title: string;
  label: string;
  scheduleText: string;
  location: string;
  description: string;
  attendances: AttendanceRecord[];
}

interface MemberOption {
  id: string;
  memberCode: string;
  fullName: string;
}

export default function EventDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [eventData, setEventData] = useState<EventDetail | null>(null);
  const [members, setMembers] = useState<MemberOption[]>([]);
  const [qrInput, setQrInput] = useState("");
  const [selectedMemberId, setSelectedMemberId] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [evRes, memRes] = await Promise.all([
        fetch(`/api/events/${params.id}`),
        fetch("/api/members"),
      ]);
      if (evRes.ok) {
        const evJson = (await evRes.json()) as { event: EventDetail };
        setEventData(evJson.event);
      }
      if (memRes.ok) {
        const memJson = (await memRes.json()) as { members: MemberOption[] };
        setMembers(memJson.members ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleQrCheckIn(e: FormEvent) {
    e.preventDefault();
    if (!qrInput.trim()) return;
    setNotice("");

    const res = await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: params.id,
        qrTokenOrCode: qrInput.trim(),
      }),
    });

    const data = (await res.json()) as {
      attendance?: AttendanceRecord;
      error?: string;
    };
    if (!res.ok) {
      setNotice(data.error ?? "Gagal mencatat presensi.");
      return;
    }

    setQrInput("");
    setNotice(`Presensi tercatat untuk ${data.attendance?.member.fullName}.`);
    loadData();
  }

  async function handleManualCheckIn(e: FormEvent) {
    e.preventDefault();
    if (!selectedMemberId) return;
    setNotice("");

    const res = await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: params.id,
        memberId: selectedMemberId,
      }),
    });

    const data = (await res.json()) as {
      attendance?: AttendanceRecord;
      error?: string;
    };
    if (!res.ok) {
      setNotice(data.error ?? "Gagal mencatat presensi manual.");
      return;
    }

    setSelectedMemberId("");
    setNotice(`Presensi tercatat untuk ${data.attendance?.member.fullName}.`);
    loadData();
  }

  if (loading) {
    return <div className="p-8 text-sm text-tifid-dark/65">Memuat detail event...</div>;
  }

  if (!eventData) {
    return (
      <div className="p-8 text-sm text-tifid-dark">
        Event tidak ditemukan.{" "}
        <Link href="/dashboard/events" className="font-bold text-tifid-primary">
          Kembali
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          href="/dashboard/events"
          className="text-xs font-bold text-tifid-primary hover:underline"
        >
          ← Kembali ke Daftar Event
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-tifid-dark">
          {eventData.title}
        </h1>
        <p className="mt-1 text-sm text-tifid-dark/70">
          {eventData.label} • {eventData.scheduleText} • {eventData.location}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <form
          onSubmit={handleQrCheckIn}
          className="space-y-3 rounded-2xl border border-tifid-dark/12 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-tifid-dark">
            <QrCode className="h-4 w-4 text-tifid-primary" />
            <span>Check-in via QR Token / Kode Anggota</span>
          </div>
          <input
            value={qrInput}
            onChange={(e) => setQrInput(e.target.value)}
            placeholder="Tempel hasil scan QR atau ketik TIFID-2026-001"
            className="w-full rounded-xl border border-tifid-dark/15 px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          />
          <button
            type="submit"
            className="rounded-xl bg-tifid-primary px-4 py-2 text-xs font-bold text-tifid-deep hover:bg-tifid-accent"
          >
            Catat Kehadiran QR
          </button>
        </form>

        <form
          onSubmit={handleManualCheckIn}
          className="space-y-3 rounded-2xl border border-tifid-dark/12 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-tifid-dark">
            <UserCheck className="h-4 w-4 text-tifid-primary" />
            <span>Check-in Manual Anggota</span>
          </div>
          <select
            value={selectedMemberId}
            onChange={(e) => setSelectedMemberId(e.target.value)}
            className="w-full rounded-xl border border-tifid-dark/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-tifid-primary"
          >
            <option value="">Pilih anggota...</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.memberCode} — {m.fullName}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-xl bg-tifid-dark px-4 py-2 text-xs font-bold text-white hover:bg-tifid-primary hover:text-tifid-deep"
          >
            Tandai Hadir
          </button>
        </form>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-tifid-primary/30 bg-tifid-soft/60 px-4 py-3 text-xs font-semibold text-tifid-dark">
          <CheckCircle2 className="h-4 w-4 text-tifid-primary" />
          <span>{notice}</span>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-tifid-dark/12 bg-white shadow-sm">
        <div className="border-b border-tifid-dark/10 px-5 py-4">
          <h2 className="text-base font-bold text-tifid-dark">
            Daftar Kehadiran ({eventData.attendances.length})
          </h2>
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-tifid-dark/10 bg-tifid-surface/70 text-xs uppercase tracking-wider text-tifid-dark/70">
              <th className="px-4 py-3">Kode</th>
              <th className="px-4 py-3">Nama Anggota</th>
              <th className="px-4 py-3">Kampus</th>
              <th className="px-4 py-3">Divisi</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-tifid-dark/10">
            {eventData.attendances.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-tifid-dark/60">
                  Belum ada peserta yang melakukan check-in.
                </td>
              </tr>
            ) : (
              eventData.attendances.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-mono text-xs font-bold text-tifid-primary">
                    {row.member.memberCode}
                  </td>
                  <td className="px-4 py-3 font-semibold text-tifid-dark">
                    {row.member.fullName}
                  </td>
                  <td className="px-4 py-3 text-xs text-tifid-dark/75">
                    {row.member.campus}
                  </td>
                  <td className="px-4 py-3 text-xs text-tifid-dark/75">
                    {row.member.division}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
