"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  CalendarDays,
  Home,
  LayoutDashboard,
  LogOut,
  UserPlus,
  Users,
} from "lucide-react";
import { TifidLogoMark } from "@/components/public/Navbar";

interface SidebarProps {
  userName?: string | null;
  userRole?: string;
}

export default function Sidebar({ userName, userRole }: SidebarProps) {
  const pathname = usePathname();
  const isStaff = userRole === "ADMIN" || userRole === "STAFF";

  const links = [
    { href: "/dashboard", label: "Ringkasan", icon: LayoutDashboard, staffOnly: false },
    { href: "/dashboard/members", label: "Daftar Anggota", icon: Users, staffOnly: true },
    { href: "/dashboard/members/new", label: "Tambah Anggota", icon: UserPlus, staffOnly: true },
    { href: "/dashboard/events", label: "Event & Presensi", icon: CalendarDays, staffOnly: true },
  ].filter((item) => !item.staffOnly || isStaff);

  return (
    <aside className="flex w-full flex-col justify-between border-b border-tifid-dark/10 bg-tifid-deep text-white md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="p-5">
        <Link href="/" className="flex items-center gap-3 pb-6 border-b border-white/10">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white p-1.5 text-tifid-primary">
            <TifidLogoMark />
          </span>
          <div>
            <div className="text-base font-bold tracking-tight">TIFID Panel</div>
            <div className="text-[11px] uppercase tracking-widest text-tifid-accent">
              {userRole || "MEMBER"}
            </div>
          </div>
        </Link>

        <nav className="mt-6 flex flex-row gap-2 overflow-x-auto md:flex-col">
          {links.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href ||
                  (item.href !== "/dashboard/members/new" &&
                    pathname.startsWith(`${item.href}/`) &&
                    !pathname.startsWith("/dashboard/members/new"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-tifid-primary text-tifid-deep font-semibold"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 p-5 space-y-3">
        {userName && (
          <div className="rounded-xl bg-white/5 px-3 py-2 text-xs">
            <div className="text-white/60">Masuk sebagai</div>
            <div className="truncate font-semibold text-white">{userName}</div>
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Home className="h-4 w-4" />
            <span>Lihat Beranda Publik</span>
          </Link>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-rose-200 hover:bg-rose-500/20"
          >
            <LogOut className="h-4 w-4" />
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
