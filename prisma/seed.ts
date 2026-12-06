import { MemberStatus, PrismaClient, ProjectStatus, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminPasswordHash = await bcrypt.hash("admin12345", 10);
  const staffPasswordHash = await bcrypt.hash("staff12345", 10);

  await prisma.user.upsert({
    where: { email: "admin@tifid.id" },
    update: {},
    create: {
      name: "Admin TIFID",
      email: "admin@tifid.id",
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
    },
  });

  await prisma.user.upsert({
    where: { email: "pengurus@tifid.id" },
    update: {},
    create: {
      name: "Pengurus TIFID",
      email: "pengurus@tifid.id",
      passwordHash: staffPasswordHash,
      role: UserRole.STAFF,
    },
  });

  const sampleMembers = [
    {
      memberCode: "TIFID-2026-001",
      fullName: "Adli Pratama",
      email: "adli@tifid.id",
      whatsapp: "081234567890",
      campus: "Universitas Indonesia",
      major: "Teknik Informatika",
      division: "Software & App Development",
      bio: "Fokus pada Next.js, TypeScript, dan integrasi API cloud.",
      status: MemberStatus.ACTIVE,
      qrToken: "qr-tifid-001",
    },
    {
      memberCode: "TIFID-2026-002",
      fullName: "Nadia Putri",
      email: "nadia@tifid.id",
      whatsapp: "082198765432",
      campus: "Institut Teknologi Bandung",
      major: "Informatika",
      division: "Riset AI & Data Science",
      bio: "Mengeksplorasi workflow otomasi Python dan evaluasi model LLM.",
      status: MemberStatus.ACTIVE,
      qrToken: "qr-tifid-002",
    },
    {
      memberCode: "TIFID-2026-003",
      fullName: "Raka Wijaya",
      email: "raka@tifid.id",
      whatsapp: "085711223344",
      campus: "Institut Teknologi Sepuluh Nopember",
      major: "Teknologi Informasi",
      division: "Cloud, Jaringan & Cyber Security",
      bio: "Tertarik pada container Docker, hardening Linux, dan Cloudflare.",
      status: MemberStatus.PENDING,
      qrToken: "qr-tifid-003",
    },
  ];

  for (const member of sampleMembers) {
    await prisma.member.upsert({
      where: { whatsapp: member.whatsapp },
      update: {},
      create: member,
    });
  }

  const sampleEvents = [
    {
      title: "Cloudflare Edge, Pages & Webhook ke Google Sheets",
      slug: "cloudflare-edge-pages-webhook-sheets",
      label: "Live Lab • Gratis",
      scheduleText: "Sabtu, 20:00 WIB",
      description:
        "Bedah alur deployment web statis, penanaman aset vektor, dan pengiriman data formulir real-time melalui Apps Script.",
      location: "Online (Discord Stage TIFID)",
      eventDate: new Date("2026-12-12T13:00:00Z"),
      capacity: 150,
      isOpen: true,
    },
    {
      title: "Batch Sertifikat Otomatis & Broadcast Kontak",
      slug: "batch-sertifikat-otomatis-python",
      label: "Praktik Python",
      scheduleText: "Minggu, 15:30 WIB",
      description:
        "Workshop membuat skrip Python untuk menghasilkan sertifikat peserta acara secara otomatis.",
      location: "Online (Google Meet)",
      eventDate: new Date("2026-12-13T08:30:00Z"),
      capacity: 100,
      isOpen: true,
    },
    {
      title: "Otomasi n8n, AI Prompting & Pameran Proyek",
      slug: "otomasi-n8n-ai-prompting-pameran-proyek",
      label: "Workflow & AI",
      scheduleText: "Mingguan • Divisi AI",
      description:
        "Sesi kolaborasi merangkai workflow otomasi, analisis data, serta review proyek mahasiswa.",
      location: "Online (Zoom / Discord)",
      eventDate: new Date("2026-12-19T13:00:00Z"),
      capacity: 120,
      isOpen: true,
    },
  ];

  for (const ev of sampleEvents) {
    await prisma.event.upsert({
      where: { slug: ev.slug },
      update: {},
      create: ev,
    });
  }

  const existingProjects = await prisma.projectSubmission.count();
  if (existingProjects === 0) {
    await prisma.projectSubmission.createMany({
      data: [
        {
          title: "Portal Komunitas TIFID",
          submitterName: "Tim Web TIFID",
          category: "web",
          techStack: "Next.js, Tailwind CSS, Prisma, Supabase",
          repoUrl: "https://github.com/adliabi30/community-member-system",
          summary:
            "Portal komunitas untuk pendaftaran anggota, manajemen event, presensi QR, dan pengajuan proyek dengan database PostgreSQL.",
          status: ProjectStatus.LIVE,
        },
        {
          title: "Generate Sertifikat Batch (Python)",
          submitterName: "Nadia Putri",
          category: "tools",
          techStack: "Python, Pillow, Google Colab",
          summary:
            "Workflow membaca daftar nama peserta dari dataset, lalu menghasilkan sertifikat PNG yang dipersonalisasi secara batch.",
          status: ProjectStatus.LIVE,
        },
        {
          title: "Workflow Otomasi & Webhook Hub",
          submitterName: "Raka Wijaya",
          category: "infra",
          techStack: "Webhook, Google Sheets, n8n, Docker",
          summary:
            "Penghubung formulir web, spreadsheet, dan skrip notifikasi untuk mempercepat operasional kegiatan komunitas.",
          status: ProjectStatus.APPROVED,
        },
      ],
    });
  }

  const sampleArticles = [
    {
      title:
        "Menayangkan Portal Komunitas di Cloudflare & Menanamkan Aset Vektor Anti-Hilang",
      slug: "menayangkan-portal-komunitas-cloudflare-svg",
      category: "Cloud & Deployment",
      readingTime: "6 menit baca",
      excerpt:
        "Catatan teknis deployment web dan penyematan aset SVG agar identitas visual tetap tajam di semua perangkat.",
      content:
        "Gunakan aset SVG yang disematkan langsung pada komponen antarmuka agar tidak bergantung pada request aset eksternal yang rentan gagal.\n\nPastikan proses build Next.js dan cache CDN diperbarui setiap kali ada perubahan aset statis, serta gunakan header Cache-Control yang tepat untuk berkas produksi.",
      published: true,
    },
    {
      title:
        "Menghubungkan Formulir Web ke PostgreSQL & Supabase Lewat Prisma ORM",
      slug: "menghubungkan-formulir-web-postgresql-supabase-prisma",
      category: "Backend & Otomasi",
      readingTime: "7 menit baca",
      excerpt:
        "Panduan menyusun skema Prisma dengan pooled connection dan direct URL Supabase serta validasi endpoint Next.js App Router.",
      content:
        "Saat menjalankan Next.js di lingkungan serverless dengan Supabase, pisahkan DATABASE_URL (connection pooler port 6543 dengan ?pgbouncer=true) dan DIRECT_URL (port 5432 untuk migrasi).\n\nValidasi setiap input formulir publik di API route menggunakan Zod sebelum menyimpannya ke database melalui Prisma Client.",
      published: true,
    },
  ];

  for (const article of sampleArticles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {},
      create: article,
    });
  }

  const defaultSettings = [
    {
      key: "whatsapp_group_url",
      value: "https://chat.whatsapp.com/DXE4yO37ku5Hmrzh4KWTra",
    },
    {
      key: "community_name",
      value: "TIFID — Komunitas Mahasiswa IT Seluruh Indonesia",
    },
    {
      key: "registration_open",
      value: "true",
    },
  ];

  for (const setting of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }

  console.log("Seed TIFID selesai.");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
