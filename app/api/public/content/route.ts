import { ProjectStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const submitProjectSchema = z.object({
  submitterName: z.string().trim().min(2, "Nama pengaju minimal 2 karakter").max(120),
  submitterContact: z.string().trim().max(120).optional().or(z.literal("")),
  title: z.string().trim().min(3, "Judul proyek minimal 3 karakter").max(160),
  category: z.string().trim().min(2, "Kategori proyek wajib dipilih").max(60),
  techStack: z.string().trim().min(2, "Tech stack wajib diisi").max(200),
  repoUrl: z.string().trim().url("URL GitHub/Demo tidak valid").optional().or(z.literal("")),
  summary: z.string().trim().min(10, "Ringkasan proyek minimal 10 karakter").max(2000),
});

function normalizeCategory(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("web")) return "web";
  if (lower.includes("infra")) return "infra";
  if (lower.includes("tool") || lower.includes("otomasi")) return "tools";
  return "web";
}

export async function GET() {
  try {
    const [events, projects, articles] = await Promise.all([
      prisma.event.findMany({
        where: { isOpen: true },
        orderBy: { eventDate: "asc" },
        take: 12,
      }),
      prisma.projectSubmission.findMany({
        where: {
          status: { in: [ProjectStatus.APPROVED, ProjectStatus.LIVE] },
        },
        orderBy: { createdAt: "desc" },
        take: 24,
      }),
      prisma.article.findMany({
        where: { published: true },
        orderBy: { createdAt: "desc" },
        take: 12,
      }),
    ]);

    return NextResponse.json({ events, projects, articles });
  } catch (error) {
    console.error("GET /api/public/content error:", error);
    return NextResponse.json({ events: [], projects: [], articles: [] });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = submitProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data proyek tidak valid." },
        { status: 400 },
      );
    }

    const project = await prisma.projectSubmission.create({
      data: {
        title: parsed.data.title,
        submitterName: parsed.data.submitterName,
        submitterContact: parsed.data.submitterContact || null,
        category: normalizeCategory(parsed.data.category),
        techStack: parsed.data.techStack,
        repoUrl: parsed.data.repoUrl || null,
        summary: parsed.data.summary,
        status: ProjectStatus.PENDING,
      },
    });

    return NextResponse.json(
      {
        message: "Pengajuan proyek berhasil dikirim dan menunggu review pengurus.",
        project,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/public/content error:", error);
    return NextResponse.json(
      { error: "Gagal mengirim pengajuan proyek." },
      { status: 500 },
    );
  }
}
