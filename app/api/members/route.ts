import { MemberStatus, Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizeWhatsapp, requireStaffSession } from "@/lib/auth";
import { sendNotificationEmail } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";

const createMemberSchema = z.object({
  fullName: z.string().trim().min(2, "Nama minimal 2 karakter").max(120),
  email: z.string().trim().email("Format email tidak valid").optional().or(z.literal("")),
  whatsapp: z.string().trim().min(9, "Nomor WhatsApp tidak valid").max(20),
  campus: z.string().trim().min(2, "Asal kampus / jurusan wajib diisi").max(160),
  major: z.string().trim().max(120).optional().or(z.literal("")),
  division: z.string().trim().min(2, "Divisi minat wajib dipilih").max(120),
  bio: z.string().trim().max(1000).optional().or(z.literal("")),
  avatarUrl: z.string().trim().url().optional().or(z.literal("")),
  status: z.nativeEnum(MemberStatus).optional(),
});

async function generateMemberCode(): Promise<string> {
  const year = new Date().getFullYear();
  const count = await prisma.member.count();
  const suffix = String(count + 1).padStart(3, "0");
  const candidate = `TIFID-${year}-${suffix}`;
  const exists = await prisma.member.findUnique({ where: { memberCode: candidate } });
  if (!exists) return candidate;
  return `TIFID-${year}-${Date.now().toString().slice(-4)}`;
}

export async function GET(request: Request) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();
  const statusParam = searchParams.get("status")?.trim();
  const division = searchParams.get("division")?.trim();

  const where: Prisma.MemberWhereInput = {};
  if (statusParam && statusParam in MemberStatus) {
    where.status = statusParam as MemberStatus;
  }
  if (division) {
    where.division = division;
  }
  if (q) {
    where.OR = [
      { fullName: { contains: q, mode: "insensitive" } },
      { campus: { contains: q, mode: "insensitive" } },
      { memberCode: { contains: q, mode: "insensitive" } },
      { whatsapp: { contains: q } },
    ];
  }

  const members = await prisma.member.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { attendances: true },
      },
    },
  });

  return NextResponse.json({ members });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createMemberSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Data pendaftaran tidak valid.",
        },
        { status: 400 },
      );
    }

    const { status: requestedStatus, ...data } = parsed.data;
    const whatsapp = normalizeWhatsapp(data.whatsapp);
    if (whatsapp.length < 9) {
      return NextResponse.json(
        { error: "Nomor WhatsApp tidak valid." },
        { status: 400 },
      );
    }

    // Only staff may assign ACTIVE/INACTIVE directly; public signups start as PENDING
    let assignedStatus: MemberStatus = MemberStatus.PENDING;
    if (requestedStatus) {
      const authCheck = await requireStaffSession();
      if (!authCheck.errorResponse) {
        assignedStatus = requestedStatus;
      }
    }

    const existing = await prisma.member.findFirst({
      where: {
        OR: [
          { whatsapp },
          ...(data.email ? [{ email: data.email.toLowerCase() }] : []),
        ],
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Nomor WhatsApp atau email sudah terdaftar sebagai anggota." },
        { status: 409 },
      );
    }

    const memberCode = await generateMemberCode();
    const member = await prisma.member.create({
      data: {
        memberCode,
        fullName: data.fullName,
        email: data.email ? data.email.toLowerCase() : null,
        whatsapp,
        campus: data.campus,
        major: data.major || null,
        division: data.division,
        bio: data.bio || null,
        avatarUrl: data.avatarUrl || null,
        status: assignedStatus,
      },
    });

    if (member.email) {
      await sendNotificationEmail({
        to: member.email,
        subject: `Pendaftaran Anggota TIFID (${member.memberCode})`,
        text: `Halo ${member.fullName}, pendaftaran Anda di TIFID berhasil dicatat dengan kode ${member.memberCode} (status: ${member.status}).`,
      }).catch(() => undefined);
    }

    return NextResponse.json(
      {
        message: "Pendaftaran anggota berhasil disimpan.",
        member,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/members error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan data anggota." },
      { status: 500 },
    );
  }
}
