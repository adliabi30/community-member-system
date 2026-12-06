import { AttendanceStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const checkInSchema = z.object({
  eventId: z.string().min(1, "Event wajib dipilih"),
  memberId: z.string().optional(),
  qrTokenOrCode: z.string().optional(),
  status: z.nativeEnum(AttendanceStatus).default(AttendanceStatus.PRESENT),
  notes: z.string().trim().max(300).optional(),
});

function parseTokenInput(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as { token?: string; code?: string };
      return parsed.token ?? parsed.code ?? trimmed;
    } catch {
      return trimmed;
    }
  }
  return trimmed;
}

export async function GET(request: Request) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(request.url);
  const eventId = searchParams.get("eventId")?.trim();

  const attendances = await prisma.attendance.findMany({
    where: eventId ? { eventId } : undefined,
    include: {
      member: {
        select: {
          id: true,
          memberCode: true,
          fullName: true,
          campus: true,
          division: true,
        },
      },
      event: {
        select: {
          id: true,
          title: true,
          eventDate: true,
        },
      },
    },
    orderBy: { checkedInAt: "desc" },
  });

  return NextResponse.json({ attendances });
}

export async function POST(request: Request) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = checkInSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data presensi tidak valid." },
        { status: 400 },
      );
    }

    const { eventId, memberId, qrTokenOrCode, status, notes } = parsed.data;
    let resolvedMemberId = memberId;

    if (!resolvedMemberId && qrTokenOrCode) {
      const tokenOrCode = parseTokenInput(qrTokenOrCode);
      const member = await prisma.member.findFirst({
        where: {
          OR: [
            { qrToken: tokenOrCode },
            { memberCode: { equals: tokenOrCode, mode: "insensitive" } },
          ],
        },
        select: { id: true },
      });
      if (!member) {
        return NextResponse.json(
          { error: "QR token atau kode anggota tidak ditemukan." },
          { status: 404 },
        );
      }
      resolvedMemberId = member.id;
    }

    if (!resolvedMemberId) {
      return NextResponse.json(
        { error: "Pilih anggota atau masukkan kode QR anggota." },
        { status: 400 },
      );
    }

    const attendance = await prisma.attendance.upsert({
      where: {
        eventId_memberId: {
          eventId,
          memberId: resolvedMemberId,
        },
      },
      update: {
        status,
        notes: notes || null,
        checkedInAt: new Date(),
      },
      create: {
        eventId,
        memberId: resolvedMemberId,
        status,
        notes: notes || null,
      },
      include: {
        member: {
          select: {
            id: true,
            memberCode: true,
            fullName: true,
            campus: true,
            division: true,
          },
        },
      },
    });

    return NextResponse.json({ attendance }, { status: 201 });
  } catch (error) {
    console.error("POST /api/attendance error:", error);
    return NextResponse.json(
      { error: "Gagal mencatat presensi." },
      { status: 500 },
    );
  }
}
