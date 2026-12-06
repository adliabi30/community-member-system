export const fallbackEvents = [
  {
    id: "fallback-1",
    slug: "cloudflare-edge-pages-webhook-sheets",
    label: "Live Lab • Gratis",
    scheduleText: "Sabtu, 20:00 WIB",
    title: "Cloudflare Edge, Pages & Webhook ke Google Sheets",
    description:
      "Bedah alur deployment web statis, penanaman aset vektor, dan pengiriman data formulir real-time melalui Apps Script.",
    location: "Online (Discord Stage TIFID)",
    eventDate: new Date("2026-12-12T13:00:00Z"),
    isOpen: true,
  },
  {
    id: "fallback-2",
    slug: "batch-sertifikat-otomatis-python",
    label: "Praktik Python",
    scheduleText: "Minggu, 15:30 WIB",
    title: "Batch Sertifikat Otomatis & Broadcast Kontak",
    description:
      "Workshop membuat skrip Python untuk menghasilkan sertifikat peserta acara secara otomatis.",
    location: "Online (Google Meet)",
    eventDate: new Date("2026-12-13T08:30:00Z"),
    isOpen: true,
  },
  {
    id: "fallback-3",
    slug: "otomasi-n8n-ai-prompting-pameran-proyek",
    label: "Workflow & AI",
    scheduleText: "Mingguan • Divisi AI",
    title: "Otomasi n8n, AI Prompting & Pameran Proyek",
    description:
      "Sesi kolaborasi merangkai workflow otomasi, analisis data, serta review proyek mahasiswa.",
    location: "Online (Zoom / Discord)",
    eventDate: new Date("2026-12-19T13:00:00Z"),
    isOpen: true,
  },
];

export const fallbackProjects = [
  {
    id: "proj-1",
    category: "web",
    title: "Portal Komunitas TIFID",
    submitterName: "Tim Web TIFID",
    techStack: "Next.js, Tailwind CSS, Prisma, Supabase",
    repoUrl: "https://github.com/adliabi30/community-member-system",
    summary:
      "Portal komunitas untuk pendaftaran anggota, manajemen event, presensi QR, dan pengajuan proyek dengan database PostgreSQL.",
    status: "LIVE",
  },
  {
    id: "proj-2",
    category: "tools",
    title: "Generate Sertifikat Batch (Python)",
    submitterName: "Nadia Putri",
    techStack: "Python, Pillow, Google Colab",
    repoUrl: null,
    summary:
      "Workflow membaca daftar nama peserta dari dataset, lalu menghasilkan sertifikat PNG yang dipersonalisasi secara batch.",
    status: "LIVE",
  },
  {
    id: "proj-3",
    category: "infra",
    title: "Workflow Otomasi & Webhook Hub",
    submitterName: "Raka Wijaya",
    techStack: "Webhook, Google Sheets, n8n, Docker",
    repoUrl: null,
    summary:
      "Penghubung formulir web, spreadsheet, dan skrip notifikasi untuk mempercepat operasional kegiatan komunitas.",
    status: "APPROVED",
  },
];

export const fallbackArticles = [
  {
    id: "art-1",
    slug: "menayangkan-portal-komunitas-cloudflare-svg",
    category: "Cloud & Deployment",
    readingTime: "6 menit baca",
    title:
      "Menayangkan Portal Komunitas di Cloudflare & Menanamkan Aset Vektor Anti-Hilang",
    excerpt:
      "Catatan teknis deployment web dan penyematan aset SVG agar identitas visual tetap tajam di semua perangkat.",
    content:
      "Gunakan aset SVG yang disematkan langsung pada komponen antarmuka agar tidak bergantung pada request aset eksternal yang rentan gagal.\n\nPastikan proses build Next.js dan cache CDN diperbarui setiap kali ada perubahan aset statis, serta gunakan header Cache-Control yang tepat untuk berkas produksi.",
  },
  {
    id: "art-2",
    slug: "menghubungkan-formulir-web-postgresql-supabase-prisma",
    category: "Backend & Otomasi",
    readingTime: "7 menit baca",
    title:
      "Menghubungkan Formulir Web ke PostgreSQL & Supabase Lewat Prisma ORM",
    excerpt:
      "Panduan menyusun skema Prisma dengan pooled connection dan direct URL Supabase serta validasi endpoint Next.js App Router.",
    content:
      "Saat menjalankan Next.js di lingkungan serverless dengan Supabase, pisahkan DATABASE_URL (connection pooler port 6543 dengan ?pgbouncer=true) dan DIRECT_URL (port 5432 untuk migrasi).\n\nValidasi setiap input formulir publik di API route menggunakan Zod sebelum menyimpannya ke database melalui Prisma Client.",
  },
];

export const tifidFaqs = [
  {
    question: "Siapa saja yang boleh bergabung di TIFID?",
    answer:
      "Mahasiswa maupun pelajar di Indonesia yang memiliki minat di bidang Teknologi Informasi, pemrograman, jaringan, desain produk digital, atau AI dapat bergabung, baik pemula maupun tingkat lanjut.",
  },
  {
    question: "Apakah bergabung dengan komunitas TIFID dipungut biaya?",
    answer:
      "Tidak. Sesi diskusi, bedah kode, dan kolaborasi proyek komunitas terbuka tanpa biaya pendaftaran.",
  },
  {
    question: "Bagaimana cara menampilkan proyek saya di halaman TIFID?",
    answer:
      "Pilih tab Ajukan Proyek pada formulir di beranda untuk mengirimkan detail proyek Anda. Pengurus akan meninjau dan mempublikasikannya di halaman Proyek.",
  },
  {
    question: "Bagaimana sistem presensi QR bekerja saat event berlangsung?",
    answer:
      "Setiap anggota terdaftar mendapatkan kode anggota dan kartu QR unik. Saat event berlangsung, pengurus dapat memindai atau memasukkan kode QR di panel Event & Presensi.",
  },
];
