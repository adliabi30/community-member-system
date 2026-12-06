import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createEventSchema = z.object({
  title: z.string().trim().min(3, "Judul event minimal 3 karakter").max(160),
  label: z.string().trim().min(2).max(60).default("Workshop"),
  scheduleText: z.string().trim().min(2, "Jadwal teks wajib diisi").max(120),
  description: z.string().trim().min(5, "Deskripsi minimal 5 karakter").max(2000),
  location: z.string().trim().min(2).max(160).default("Online (Discord / Meet)"),
  eventDate: z.string().min(1, "Tanggal event wajib diisi"),
  capacity: z.coerce.number().int().positive().optional().nullable(),
  isOpen: z.boolean().default(true),
  imageUrl: z.string().trim().optional().nullable(),
});

function makeSlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base}-${Date.now().toString(36)}`;
}

export async function GET() {
  const events = await prisma.event.findMany({
    orderBy: { eventDate: "asc" },
    include: {
      _count: {
        select: { attendances: true },
      },
    },
  });

  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = createEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data event tidak valid." },
        { status: 400 },
      );
    }

    const parsedDate = new Date(parsed.data.eventDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { error: "Format tanggal event tidak valid." },
        { status: 400 },
      );
    }

    const event = await prisma.event.create({
      data: {
        title: parsed.data.title,
        slug: makeSlug(parsed.data.title),
        label: parsed.data.label,
        scheduleText: parsed.data.scheduleText,
        description: parsed.data.description,
        location: parsed.data.location,
        eventDate: parsedDate,
        capacity: parsed.data.capacity ?? null,
        isOpen: parsed.data.isOpen,
        imageUrl: parsed.data.imageUrl || null,
      },
    });

    return NextResponse.json({ event }, { status: 201 });
  } catch (error) {
    console.error("POST /api/events error:", error);
    return NextResponse.json(
      { error: "Gagal membuat event baru." },
      { status: 500 },
    );
  }
}
