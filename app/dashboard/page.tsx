import Link from "next/link";
import { CalendarDays, CheckCircle2, Clock, FolderGit2, Users } from "lucide-react";
import { getServerAuthSession, isStaffRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getServerAuthSession();
  const isStaff = isStaffRole(session?.user.role);

  if (!isStaff && session?.user.memberId) {
    const member = await prisma.member.findUnique({
      where: { id: session.user.memberId },
      include: {
        attendances: {
          include: {
            event: { select: { title: true, scheduleText: true, eventDate: true } },
          },
          orderBy: { checkedInAt: "desc" },
        },
      },
    });

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-tifid-primary">
            {"// Portal Anggota TIFID"}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-tifid-dark">
            Halo, {member?.fullName ?? session.user.name}
          </h1>
          <p className="text-sm text-tifid-dark/70">
            Kartu anggota digital dan riwayat kehadiran Anda di event TIFID.
          </p>
        </div>

        {member && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-tifid-primary">
                  {member.memberCode}
                </span>
                <span className="rounded-full bg-tifid-soft px-3 py-1 text-xs font-bold text-tifid-dark">
                  {member.status}
                </span>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-tifid-dark/60">Kampus / Jurusan</dt>
                  <dd className="font-semibold text-tifid-dark">{member.campus}</dd>
                </div>
                <div>
                  <dt className="text-xs text-tifid-dark/60">Divisi Minat</dt>
                  <dd className="font-semibold text-tifid-dark">{member.division}</dd>
                </div>
                <div>
                  <dt className="text-xs text-tifid-dark/60">WhatsApp</dt>
                  <dd className="font-mono text-tifid-dark">{member.whatsapp}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-tifid-dark/12 bg-white p-6 text-center shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/members/${member.id}/qrcode`}
                alt={`QR ${member.memberCode}`}
                className="h-44 w-44 rounded-xl border border-tifid-dark/10 bg-white p-2"
              />
              <p className="mt-3 text-xs text-tifid-dark/70">
                Tunjukkan QR ini kepada panitia untuk presensi event TIFID.
              </p>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-tifid-dark">
            Riwayat Kehadiran Event
          </h2>
          {member && member.attendances.length > 0 ? (
            <ul className="mt-4 divide-y divide-tifid-dark/10">
              {member.attendances.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <div className="font-semibold text-tifid-dark">
                      {item.event.title}
                    </div>
                    <div className="text-xs text-tifid-dark/60">
                      {item.event.scheduleText}
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-tifid-dark/65">
              Belum ada catatan presensi event.
            </p>
          )}
        </div>
      </div>
    );
  }

  let totalMembers = 0;
  let activeMembers = 0;
  let pendingMembers = 0;
  let totalEvents = 0;
  let totalAttendances = 0;
  let totalProjects = 0;
  let recentMembers: {
    id: string;
    memberCode: string;
    fullName: string;
    campus: string;
    division: string;
    status: string;
  }[] = [];
  let upcomingEvents: {
    id: string;
    title: string;
    scheduleText: string;
    _count: { attendances: number };
  }[] = [];

  try {
    [
      totalMembers,
      activeMembers,
      pendingMembers,
      totalEvents,
      totalAttendances,
      totalProjects,
      recentMembers,
      upcomingEvents,
    ] = await Promise.all([
      prisma.member.count(),
      prisma.member.count({ where: { status: "ACTIVE" } }),
      prisma.member.count({ where: { status: "PENDING" } }),
      prisma.event.count(),
      prisma.attendance.count(),
      prisma.projectSubmission.count(),
      prisma.member.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          memberCode: true,
          fullName: true,
          campus: true,
          division: true,
          status: true,
        },
      }),
      prisma.event.findMany({
        orderBy: { eventDate: "asc" },
        take: 4,
        select: {
          id: true,
          title: true,
          scheduleText: true,
          _count: { select: { attendances: true } },
        },
      }),
    ]);
  } catch {
    // Database not yet migrated
  }

  const stats = [
    { label: "Total Anggota", value: totalMembers, icon: Users },
    { label: "Anggota Aktif", value: activeMembers, icon: CheckCircle2 },
    { label: "Menunggu Verifikasi", value: pendingMembers, icon: Clock },
    { label: "Event Komunitas", value: totalEvents, icon: CalendarDays },
    { label: "Total Presensi", value: totalAttendances, icon: CheckCircle2 },
    { label: "Proyek Diajukan", value: totalProjects, icon: FolderGit2 },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-tifid-primary">
            {"// Dashboard Pengurus TIFID"}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-tifid-dark">
            Ringkasan Sistem Komunitas
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/dashboard/members/new"
            className="rounded-xl bg-tifid-primary px-4 py-2 text-xs font-bold text-tifid-deep hover:bg-tifid-accent"
          >
            + Tambah Anggota
          </Link>
          <Link
            href="/dashboard/events/new"
            className="rounded-xl border border-tifid-dark/15 bg-white px-4 py-2 text-xs font-bold text-tifid-dark hover:border-tifid-primary"
          >
            + Buat Event
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-2xl border border-tifid-dark/12 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="text-xs font-semibold text-tifid-dark/65">
                  {stat.label}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-tifid-dark">
                  {stat.value}
                </div>
              </div>
              <div className="rounded-xl bg-tifid-soft p-3 text-tifid-primary">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-tifid-dark">
              Pendaftar Anggota Terbaru
            </h2>
            <Link
              href="/dashboard/members"
              className="text-xs font-bold text-tifid-primary hover:underline"
            >
              Kelola Semua →
            </Link>
          </div>
          {recentMembers.length > 0 ? (
            <ul className="mt-4 divide-y divide-tifid-dark/10">
              {recentMembers.map((member) => (
                <li
                  key={member.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <div className="font-semibold text-tifid-dark">
                      {member.fullName}
                    </div>
                    <div className="text-xs text-tifid-dark/65">
                      {member.memberCode} • {member.campus}
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      member.status === "ACTIVE"
                        ? "bg-emerald-100 text-emerald-800"
                        : member.status === "PENDING"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {member.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-tifid-dark/60">
              Belum ada data anggota atau database belum dimigrasi.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-tifid-dark">
              Agenda Event & Presensi
            </h2>
            <Link
              href="/dashboard/events"
              className="text-xs font-bold text-tifid-primary hover:underline"
            >
              Kelola Event →
            </Link>
          </div>
          {upcomingEvents.length > 0 ? (
            <ul className="mt-4 divide-y divide-tifid-dark/10">
              {upcomingEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <div>
                    <Link
                      href={`/dashboard/events/${ev.id}`}
                      className="font-semibold text-tifid-dark hover:text-tifid-primary"
                    >
                      {ev.title}
                    </Link>
                    <div className="text-xs text-tifid-dark/65">
                      {ev.scheduleText}
                    </div>
                  </div>
                  <span className="rounded-full bg-tifid-soft px-3 py-1 text-xs font-bold text-tifid-dark">
                    {ev._count.attendances} hadir
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-tifid-dark/60">
              Belum ada jadwal event.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
