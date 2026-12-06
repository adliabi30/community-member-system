import { NextResponse } from "next/server";
import { z } from "zod";
import { requireStaffSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const patchSettingsSchema = z.object({
  settings: z.record(z.string().min(1), z.string()),
});

export async function GET() {
  try {
    const rows = await prisma.siteSetting.findMany();
    const settings = rows.reduce<Record<string, string>>((acc, row) => {
      acc[row.key] = row.value;
      return acc;
    }, {});

    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET /api/public/settings error:", error);
    return NextResponse.json({ settings: {} });
  }
}

export async function PATCH(request: Request) {
  const { errorResponse } = await requireStaffSession();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const parsed = patchSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Format pengaturan tidak valid." },
        { status: 400 },
      );
    }

    const entries = Object.entries(parsed.data.settings);
    await Promise.all(
      entries.map(([key, value]) =>
        prisma.siteSetting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        }),
      ),
    );

    return NextResponse.json({ updated: true });
  } catch (error) {
    console.error("PATCH /api/public/settings error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui pengaturan situs." },
      { status: 500 },
    );
  }
}
