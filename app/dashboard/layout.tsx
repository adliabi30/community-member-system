import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import { getServerAuthSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getServerAuthSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-tifid-surface md:flex">
      <Sidebar
        userName={session.user.name}
        userRole={session.user.role}
      />
      <main className="flex-1 p-5 md:p-8">{children}</main>
    </div>
  );
}
