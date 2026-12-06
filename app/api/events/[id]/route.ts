import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const updateEventSchema = z.object({
  title: z.string().trim().min(3).max(160).optional(),
  label: z.string().trim().min(2).max(60).optional(),
  scheduleText: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().min(5).max(2000).optional(),
  location: z.string().trim().min(2).max(160).optional(),
  eventDate: z.string().optional(),
  capacity: z.coerce.number().int().positive().optional().nullable(),
  isOpen: z.boolean().optional(),
  imageUrl: z.string().trim().optional().nullable(),
});

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const event = await prisma.event.findUnique({
    where: { id: params.id },
    include: {
      attendances: {
        include: {
          member: {
            select: {
              id: true,
              memberCode: true,
              fullName: true,
              campus: true,
              division: true,
              whatsapp: true,
            },
          },
        },
        orderBy: { checkedInAt: "desc" },
      },
    },
  });

  if (!event) {
    return NextResponse.json({ error: "Event tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({ event });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = updateEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data event tidak valid." },
        { status: 400 },
      );
    }

    const { eventDate, ...rest } = parsed.data;
    const data: Record<string, unknown> = { ...rest };
    if (eventDate) {
      const parsedDate = new Date(eventDate);
      if (Number.isNaN(parsedDate.getTime())) {
        return NextResponse.json(
          { error: "Format tanggal event tidak valid." },
          { status: 400 },
        );
      }
      data.eventDate = parsedDate;
    }

    const event = await prisma.event.update({
      where: { id: params.id },
      data,
    });

    return NextResponse.json({ event });
  } catch (error) {
    console.error("PATCH /api/events/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui event." },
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
    await prisma.event.delete({ where: { id: params.id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/events/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus event." },
      { status: 500 },
    );
  }
}
