"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarPlus, QrCode, Trash2 } from "lucide-react";

interface EventRow {
  id: string;
  title: string;
  label: string;
  scheduleText: string;
  location: string;
  eventDate: string;
  isOpen: boolean;
  _count?: { attendances: number };
}

export default function DashboardEventsPage() {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/events")
      .then((res) => res.json())
      .then((data: { events?: EventRow[] }) => setEvents(data.events ?? []))
      .finally(() => setLoading(false));
  }, []);

  async function toggleOpen(ev: EventRow) {
    const response = await fetch(`/api/events/${ev.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isOpen: !ev.isOpen }),
    });
    if (response.ok) {
      setEvents((prev) =>
        prev.map((item) =>
          item.id === ev.id ? { ...item, isOpen: !item.isOpen } : item,
        ),
      );
    }
  }

  async function deleteEvent(id: string, title: string) {
    if (!confirm(`Hapus event "${title}"?`)) return;
    const response = await fetch(`/api/events/${id}`, { method: "DELETE" });
    if (response.ok) {
      setEvents((prev) => prev.filter((item) => item.id !== id));
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-tifid-primary">
            {"// Manajemen Agenda"}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-tifid-dark">
            Event & Presensi Komunitas
          </h1>
        </div>
        <Link
          href="/dashboard/events/new"
          className="inline-flex items-center gap-2 rounded-xl bg-tifid-primary px-4 py-2 text-xs font-bold text-tifid-deep hover:bg-tifid-accent"
        >
          <CalendarPlus className="h-4 w-4" />
          Buat Event Baru
        </Link>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-tifid-dark/12 bg-white p-8 text-center text-sm text-tifid-dark/60">
          Memuat daftar event...
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-tifid-dark/12 bg-white p-8 text-center text-sm text-tifid-dark/60">
          Belum ada event yang terdaftar.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col justify-between rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-tifid-soft px-3 py-1 font-bold text-tifid-dark">
                    {ev.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleOpen(ev)}
                    className={`rounded-full px-3 py-1 font-bold ${
                      ev.isOpen
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {ev.isOpen ? "Dibuka" : "Ditutup"}
                  </button>
                </div>
                <h2 className="mt-3 text-lg font-bold text-tifid-dark">
                  {ev.title}
                </h2>
                <p className="mt-1 text-xs text-tifid-dark/65">
                  {ev.scheduleText} • {ev.location}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-tifid-dark/10 pt-4">
                <span className="text-xs font-bold text-tifid-primary">
                  {ev._count?.attendances ?? 0} peserta hadir
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/dashboard/events/${ev.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-tifid-dark px-3 py-1.5 text-xs font-bold text-white hover:bg-tifid-primary hover:text-tifid-deep"
                  >
                    <QrCode className="h-3.5 w-3.5" />
                    Presensi QR
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteEvent(ev.id, ev.title)}
                    aria-label="Hapus event"
                    className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
