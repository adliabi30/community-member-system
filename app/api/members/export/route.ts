import { NextResponse } from "next/server";
import { requireStaffSession } from "@/lib/auth";
import { serializeCsv } from "@/lib/csv";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  const members = await prisma.member.findMany({
    orderBy: { createdAt: "desc" },
  });

  const rows = members.map((m) => ({
    memberCode: m.memberCode,
    fullName: m.fullName,
    email: m.email ?? "",
    whatsapp: m.whatsapp,
    campus: m.campus,
    division: m.division,
    status: m.status,
    joinedAt: m.joinedAt.toISOString(),
  }));

  const csv = serializeCsv(rows, [
    { key: "memberCode", header: "Kode Anggota" },
    { key: "fullName", header: "Nama Lengkap" },
    { key: "email", header: "Email" },
    { key: "whatsapp", header: "WhatsApp" },
    { key: "campus", header: "Kampus / Jurusan" },
    { key: "division", header: "Divisi" },
    { key: "status", header: "Status" },
    { key: "joinedAt", header: "Tanggal Daftar" },
  ]);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="anggota-tifid.csv"',
    },
  });
}
