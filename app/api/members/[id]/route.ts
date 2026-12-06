import { MemberStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizeWhatsapp, requireStaffSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateMemberSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  email: z.string().trim().email().optional().nullable().or(z.literal("")),
  whatsapp: z.string().trim().min(9).max(20).optional(),
  campus: z.string().trim().min(2).max(160).optional(),
  major: z.string().trim().max(120).optional().nullable(),
  division: z.string().trim().min(2).max(120).optional(),
  bio: z.string().trim().max(1000).optional().nullable(),
  avatarUrl: z.string().trim().optional().nullable(),
  status: z.nativeEnum(MemberStatus).optional(),
});

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  const member = await prisma.member.findUnique({
    where: { id: params.id },
    include: {
      attendances: {
        include: { event: { select: { id: true, title: true, eventDate: true } } },
        orderBy: { checkedInAt: "desc" },
      },
    },
  });

  if (!member) {
    return NextResponse.json({ error: "Anggota tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ member });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = updateMemberSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data pembaruan tidak valid." },
        { status: 400 },
      );
    }

    const updateData = { ...parsed.data };
    if (updateData.whatsapp) {
      updateData.whatsapp = normalizeWhatsapp(updateData.whatsapp);
    }
    if (updateData.email === "") {
      updateData.email = null;
    }

    const member = await prisma.member.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json({ member });
  } catch (error) {
    console.error("PATCH /api/members/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui data anggota." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  try {
    await prisma.member.delete({ where: { id: params.id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/members/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus anggota." },
      { status: 500 },
    );
  }
}
