"use client";

import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState, type FormEvent } from "react";

const whatsappUrl = "https://chat.whatsapp.com/DXE4yO37ku5Hmrzh4KWTra";

const technologies = [
  ["TypeScript / JS", "Frontend & Node"],
  ["React & Next.js", "Modern UI / SSR"],
  ["Python & Go", "API & Automation"],
  ["Linux & Docker", "Container & VPS"],
  ["PostgreSQL", "Relational DB"],
  ["Cloudflare / Git", "Edge & CI/CD"],
];

const pillars = [
  {
    icon: "</>",
    title: "Web Engineering",
    description:
      "Membangun aplikasi web responsif, cepat, dan mudah diakses menggunakan arsitektur modern.",
  },
  {
    icon: "▤",
    title: "Cloud & DevOps",
    description:
      "Konfigurasi server Linux, kontainerisasi Docker, serta pipeline CI/CD untuk deployment otomatis.",
  },
  {
    icon: "◇",
    title: "System Security",
    description:
      "Audit keamanan dasar, hardening server, perlindungan SSL/TLS, dan praktik pengkodean aman.",
  },
  {
    icon: "ϟ",
    title: "AI & Workflow",
    description:
      "Integrasi API kecerdasan buatan, webhook, dan skrip otomasi untuk mempercepat produktivitas tim.",
  },
];

const divisions = [
  {
    number: "01",
    title: "Divisi Software & App Development",
    description:
      "Menggarap proyek aplikasi web, mobile, dan open-source lintas kampus menggunakan stack modern.",
    focus: "Full-Stack, UI/UX, Open Source",
  },
  {
    number: "02",
    title: "Divisi Riset AI & Data Science",
    description:
      "Eksplorasi model kecerdasan buatan, otomasi workflow n8n/Python, serta pengolahan data terapan.",
    focus: "LLM Integration, Python, Data Storytelling",
  },
  {
    number: "03",
    title: "Divisi Cloud, Jaringan & Cyber Security",
    description:
      "Latihan administrasi server Linux, manajemen domain & edge cloud, serta simulasi keamanan jaringan.",
    focus: "Linux, Docker, Cloudflare, CTF",
  },
  {
    number: "04",
    title: "Divisi Edukasi, Media & Kemitraan",
    description:
      "Menyelenggarakan webinar teknologi, publikasi materi belajar, dan kolaborasi dengan komunitas IT nasional.",
    focus: "Webinar, Dokumentasi, Kemitraan Kampus",
  },
];

const events = [
  {
    label: "Live Lab • Gratis",
    schedule: "Sabtu, 20:00 WIB",
    title: "Cloudflare Edge, Pages & Webhook ke Google Sheets",
    description:
      "Bedah alur deployment web statis, penanaman aset vektor, dan pengiriman data formulir real-time melalui Apps Script.",
    action: "Daftar Sesi",
    form: "anggota" as const,
  },
  {
    label: "Praktik Python",
    schedule: "Minggu, 15:30 WIB",
    title: "Batch Sertifikat Otomatis & Broadcast Kontak",
    description:
      "Workshop membuat skrip Python untuk menghasilkan sertifikat peserta acara secara otomatis.",
    action: "Daftar Sesi",
    form: "anggota" as const,
  },
  {
    label: "Workflow & AI",
    schedule: "Mingguan • Divisi AI",
    title: "Otomasi n8n, AI Prompting & Pameran Proyek",
    description:
      "Sesi kolaborasi merangkai workflow otomasi, analisis data, serta review proyek mahasiswa.",
    action: "Ajukan Karya",
    form: "proyek" as const,
  },
];

const projects = [
  {
    category: "web",
    label: "Web App",
    date: "Nov 2026",
    title: "Portal Komunitas TIFID",
    description:
      "Portal komunitas untuk pendaftaran anggota dan pengajuan proyek dengan integrasi penyimpanan data.",
    stack: ["HTML / Tailwind", "Apps Script", "Cloudflare"],
    status: "● Live",
    detail:
      "Portal komunitas menggabungkan antarmuka responsif, formulir anggota dan proyek, serta alur koordinasi melalui grup WhatsApp.",
  },
  {
    category: "tools",
    label: "Otomasi & Tools",
    date: "Nov 2026",
    title: "Generate Sertifikat Batch (Python)",
    description:
      "Skrip otomasi untuk merender sertifikat peserta kegiatan secara seragam dan cepat.",
    stack: ["Python", "Google Colab", "Batch PNG"],
    status: "● Aktif",
    detail:
      "Workflow membaca daftar nama peserta dari dataset, lalu menghasilkan sertifikat PNG yang dipersonalisasi.",
  },
  {
    category: "infra",
    label: "Infrastruktur",
    date: "2026",
    title: "Workflow Otomasi & Webhook Hub",
    description:
      "Penghubung formulir web, spreadsheet, dan skrip notifikasi untuk mempercepat operasional kegiatan.",
    stack: ["Webhook", "Google Sheets", "n8n / Python"],
    status: "v2.0",
    detail:
      "Arsitektur memanfaatkan endpoint HTTP dan skrip otomasi untuk meneruskan entri baru ke alur operasional.",
  },
];

const articles = [
  {
    category: "Cloud & Deployment",
    readingTime: "6 menit baca",
    title:
      "Menayangkan Portal Komunitas di Cloudflare & Menanamkan Aset Vektor Anti-Hilang",
    description:
      "Catatan teknis deployment web dan penyematan aset SVG agar identitas visual tetap tajam.",
    detail:
      "Gunakan aset SVG yang disematkan langsung pada antarmuka, lalu pastikan proses deployment memperbarui cache dan berkas proyek yang digunakan.",
  },
  {
    category: "Backend & Otomasi",
    readingTime: "7 menit baca",
    title:
      "Menghubungkan Formulir Web ke Google Sheets Lewat Apps Script Tanpa Server Berbayar",
    description:
      "Panduan menyusun struktur spreadsheet, endpoint Apps Script, dan izin akses Web App.",
    detail:
      "Samakan nama tab spreadsheet dengan handler Apps Script, periksa izin Web App, dan validasi endpoint sebelum menghubungkannya ke formulir publik.",
  },
];

const faqs = [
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
      "Pilih tab Ajukan Proyek pada formulir di bawah ini untuk menyiapkan detail proyek, lalu lanjutkan koordinasi dengan pengurus komunitas.",
  },
];

type FormTab = "anggota" | "proyek";
type ProjectFilter = "all" | "web" | "infra" | "tools";
type TerminalLine = {
  prompt?: string;
  text: string;
  tone?: "muted" | "accent" | "primary" | "soft";
};

const initialTerminalLines: TerminalLine[] = [
  {
    text: "# Selamat datang di terminal interaktif TIFID",
    tone: "accent",
  },
  {
    text: "Ketik help untuk melihat daftar perintah.",
    tone: "muted",
  },
  {
    prompt: "whoami",
    text: "TIFID • Komunitas Mahasiswa IT Seluruh Indonesia — Pembelajar, Pengembang & Inovator Muda.",
  },
  {
    prompt: "cat fokus.txt",
    text: "[✓] Full-Stack Web & Mobile Development",
    tone: "primary",
  },
  {
    text: "[✓] Linux Server, Docker & Cloud Deployment",
    tone: "accent",
  },
  {
    text: "[✓] Cybersecurity, AI & Integrasi Otomasi",
    tone: "soft",
  },
];

function LogoMark() {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="Logo TIFID">
      <polygon
        points="60,7 106,33 106,87 60,113 14,87 14,33"
        fill="white"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path d="M31 34H89V49H67V88H53V49H31Z" fill="currentColor" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      <span className="section-eyebrow">{"// "}{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function HomePage() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalCommand, setTerminalCommand] = useState("");
  const [terminalLines, setTerminalLines] = useState(initialTerminalLines);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("all");
  const [formTab, setFormTab] = useState<FormTab>("anggota");
  const [formNotice, setFormNotice] = useState("");
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<"admin" | "member">("admin");
  const [loginNotice, setLoginNotice] = useState("");
  const [loginSubmitting, setLoginSubmitting] = useState(false);
  const [detail, setDetail] = useState<{ title: string; body: string } | null>(
    null,
  );

  const filteredProjects = projects.filter(
    (project) => projectFilter === "all" || project.category === projectFilter,
  );

  function selectForm(tab: FormTab) {
    setFormTab(tab);
    setFormNotice("");
  }

  function handleTerminalSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = terminalCommand.trim();
    if (!command) return;

    const normalizedCommand = command.toLowerCase();
    const responses: Record<string, string> = {
      help: "Perintah: whoami, divisi, event, stack, login, kontak, clear.",
      whoami: "TIFID — Komunitas Mahasiswa IT Seluruh Indonesia.",
      divisi:
        "4 divisi: Software Development, Riset AI & Data, Cloud & Security, Edukasi & Media.",
      event:
        "Agenda: Cloudflare Edge & Sheets (Sabtu 20:00 WIB) dan Sertifikat Batch Python (Minggu 15:30 WIB).",
      stack:
        "TypeScript, React, Next.js, Python, Go, Linux, Docker, dan Cloudflare.",
      login: "Portal akses TIFID dibuka.",
      kontak: "Grup WhatsApp TIFID dibuka di tab baru.",
    };

    if (normalizedCommand === "clear") {
      setTerminalLines([]);
    } else {
      const response = responses[normalizedCommand];
      setTerminalLines((current) => [
        ...current,
        { prompt: command, text: response ?? `Perintah '${command}' tidak dikenali. Ketik 'help'.` },
      ]);
      if (normalizedCommand === "login") {
        setLoginOpen(true);
        setLoginNotice("");
      }
      if (normalizedCommand === "kontak") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
    }

    setTerminalCommand("");
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    setFormSubmitting(true);
    setFormNotice("");

    try {
      if (formTab === "anggota") {
        const response = await fetch("/api/members", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullName: String(formData.get("nama") ?? ""),
            campus: String(formData.get("kampus") ?? ""),
            whatsapp: String(formData.get("whatsapp") ?? ""),
            division: String(formData.get("divisi") ?? ""),
            bio: String(formData.get("pesan") ?? ""),
          }),
        });
        const data = (await response.json()) as {
          message?: string;
          error?: string;
          member?: { memberCode: string };
        };
        if (!response.ok) {
          setFormNotice(data.error ?? "Gagal mengirim pendaftaran.");
          return;
        }
        formElement.reset();
        setFormNotice(
          `Pendaftaran berhasil dicatat (${data.member?.memberCode ?? "TIFID"}). Silakan lanjut bergabung ke Grup WhatsApp.`,
        );
      } else {
        const response = await fetch("/api/public/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            submitterName: String(formData.get("nama") ?? ""),
            title: String(formData.get("judul") ?? ""),
            category: String(formData.get("kategori") ?? ""),
            techStack: String(formData.get("stack") ?? ""),
            repoUrl: String(formData.get("link") ?? ""),
            summary: String(formData.get("ringkasan") ?? ""),
          }),
        });
        const data = (await response.json()) as {
          message?: string;
          error?: string;
        };
        if (!response.ok) {
          setFormNotice(data.error ?? "Gagal mengirim pengajuan proyek.");
          return;
        }
        formElement.reset();
        setFormNotice(
          data.message ?? "Pengajuan proyek berhasil dikirim untuk ditinjau pengurus.",
        );
      }
    } catch {
      setFormNotice("Terjadi gangguan koneksi saat mengirim data.");
    } finally {
      setFormSubmitting(false);
    }
  }

  async function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setLoginSubmitting(true);
    setLoginNotice("");

    const payload =
      loginRole === "admin"
        ? {
            mode: "admin",
            email: String(formData.get("email") ?? ""),
            password: String(formData.get("password") ?? ""),
          }
        : {
            mode: "member",
            nama: String(formData.get("nama") ?? ""),
            whatsapp: String(formData.get("whatsapp") ?? ""),
          };

    const result = await signIn("credentials", {
      redirect: false,
      ...payload,
    });

    setLoginSubmitting(false);

    if (!result || result.error) {
      setLoginNotice(
        loginRole === "admin"
          ? "Email atau password pengurus tidak cocok."
          : "Data anggota tidak ditemukan atau status belum aktif.",
      );
      return;
    }

    setLoginOpen(false);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <>
      <div className="top-stripe" />
      <header className="site-header">
        <div className="container nav-content">
          <a className="brand" href="#beranda" aria-label="TIFID, Beranda">
            <span className="brand-logo">
              <LogoMark />
            </span>
            <span className="brand-copy">
              <strong>TIFID</strong>
              <small>TIFID • INDONESIA</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {[
              ["Beranda", "#beranda"],
              ["Tentang", "#tentang"],
              ["Fokus", "#keahlian"],
              ["Divisi", "#divisi"],
              ["Event", "#event"],
              ["Proyek", "#proyek"],
              ["Artikel", "#artikel"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
            <button
              className="login-nav-button"
              type="button"
              onClick={() => {
                setLoginOpen(true);
                setLoginNotice("");
              }}
            >
              ↗ Login
            </button>
            <a
              className="nav-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Daftar & Kontak
            </a>
          </nav>

          <div className="mobile-nav-actions">
            <button
              className="login-nav-button"
              type="button"
              onClick={() => {
                setLoginOpen(true);
                setLoginNotice("");
              }}
            >
              Login
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Navigasi seluler">
            {[
              ["Beranda", "#beranda"],
              ["Tentang TIFID", "#tentang"],
              ["Fokus Keahlian", "#keahlian"],
              ["Divisi & Struktur", "#divisi"],
              ["Event & Workshop", "#event"],
              ["Proyek", "#proyek"],
              ["Artikel", "#artikel"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="mobile-nav-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hubungi melalui Grup WhatsApp
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="hero-section grid-bg" id="beranda">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-badge">
                <span className="pulse-dot" />
                TIFID • Komunitas Mahasiswa IT Seluruh Indonesia
              </div>
              <h1>
                Eksplorasi Kode, Infrastruktur &{" "}
                <span className="text-gradient">Inovasi Digital</span>
              </h1>
              <p className="hero-description">
                Selamat datang di <strong>TIFID</strong> — ruang terbuka untuk
                berbagi eksperimen software engineering, otomasi cloud,
                keamanan sistem, dan karya teknologi berdampak.
              </p>
              <div className="shell-prompt">
                <span>$</span>
                <span>build --stack fullstack-cloud</span>
                <span className="cursor-blink">_</span>
              </div>
              <div className="hero-actions">
                <a
                  className="button button-primary"
                  href="#kontak"
                  onClick={() => selectForm("anggota")}
                >
                  Daftar Anggota TIFID <span aria-hidden="true">→</span>
                </a>
                <a
                  className="button button-light"
                  href="#kontak"
                  onClick={() => selectForm("proyek")}
                >
                  Ajukan Proyek
                </a>
                <a
                  className="button button-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Grup WhatsApp
                </a>
              </div>
              <div className="stats-row">
                <div>
                  <strong>24+</strong>
                  <span>Proyek & Riset Kampus</span>
                </div>
                <div>
                  <strong>99.9%</strong>
                  <span>Fokus Otomasi & Cloud</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Semangat Open Source</span>
                </div>
              </div>
            </div>

            <div className="terminal-window">
              <div className="terminal-titlebar">
                <div className="terminal-lights" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span>mahasiswa@tifid-id:~</span>
                <strong>bash</strong>
              </div>
              <div className="terminal-output" aria-live="polite">
                {terminalLines.map((line, index) => (
                  <p className={line.tone ? `tone-${line.tone}` : ""} key={index}>
                    {line.prompt && (
                      <span className="terminal-prompt">
                        mahasiswa@tifid-id:~$ {line.prompt}
                      </span>
                    )}
                    {line.prompt ? <span className="terminal-response">{line.text}</span> : line.text}
                  </p>
                ))}
              </div>
              <form className="terminal-form" onSubmit={handleTerminalSubmit}>
                <label htmlFor="terminal-command">$</label>
                <input
                  id="terminal-command"
                  value={terminalCommand}
                  onChange={(event) => setTerminalCommand(event.target.value)}
                  placeholder="ketik 'help', 'event', 'login', atau 'kontak'..."
                  autoComplete="off"
                />
              </form>
            </div>
          </div>
        </section>

        <section className="content-section about-section" id="tentang">
          <div className="container about-grid">
            <div className="about-copy">
              <span className="section-eyebrow">{"// Tentang TIFID"}</span>
              <h2>Menjembatani Teori Kampus dengan Praktik Industri</h2>
              <p>
                <strong>TIFID (Komunitas Mahasiswa IT Seluruh Indonesia)</strong>{" "}
                hadir sebagai wadah kolaborasi lintas kampus bagi mahasiswa IT
                yang berfokus pada pengembangan perangkat lunak yang bersih,
                skalabel, dan siap pakai.
              </p>
              <p>
                Di TIFID, setiap ide tidak berhenti di slide presentasi—tetapi
                diuji menjadi kode sumber, arsitektur cloud, hingga produk
                digital yang bermanfaat bagi masyarakat.
              </p>
              <div className="about-tags">
                <span>● Terbuka untuk Kolaborasi Proyek</span>
                <span>● Mentoring & Bedah Kode</span>
              </div>
            </div>
            <div className="technology-panel">
              <h3>Teknologi & Ekosistem Favorit</h3>
              <div className="technology-grid">
                {technologies.map(([name, description]) => (
                  <div className="technology-card" key={name}>
                    <strong>{name}</strong>
                    <span>{description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section soft-section" id="keahlian">
          <div className="container">
            <SectionHeading
              centered
              eyebrow="Pilar Fokus TIFID"
              title="Bidang Keahlian & Eksplorasi"
              description="Empat pilar utama yang menjadi fokus pembelajaran dan pengembangan di komunitas TIFID."
            />
            <div className="pillar-grid">
              {pillars.map((pillar, index) => (
                <article className={`pillar-card pillar-${index + 1}`} key={pillar.title}>
                  <div className="pillar-icon" aria-hidden="true">
                    {pillar.icon}
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="divisi">
          <div className="container">
            <div className="section-row">
              <SectionHeading
                eyebrow="Ekosistem Kerja"
                title="Divisi Komunitas TIFID"
              />
              <p>
                Setiap anggota dapat memilih kelompok minat sesuai jalur karier
                teknologi yang ingin ditekuni.
              </p>
            </div>
            <div className="division-grid">
              {divisions.map((division, index) => (
                <article className="division-card" key={division.number}>
                  <span className={`division-number division-number-${index + 1}`}>
                    {division.number}
                  </span>
                  <div>
                    <h3>{division.title}</h3>
                    <p>{division.description}</p>
                    <span className="division-focus">Fokus: {division.focus}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section soft-section" id="event">
          <div className="container">
            <div className="section-row">
              <SectionHeading
                eyebrow="Agenda Sesi TIFID"
                title="Event & Workshop Komunitas"
              />
              <a
                className="text-link"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Pantau jadwal live di Grup WA →
              </a>
            </div>
            <div className="event-grid">
              {events.map((item) => (
                <article className="event-card" key={item.title}>
                  <div>
                    <div className="event-meta">
                      <span>{item.label}</span>
                      <small>{item.schedule}</small>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="event-footer">
                    <span>● Pendaftaran Dibuka</span>
                    <a
                      href="#kontak"
                      onClick={() => selectForm(item.form)}
                      className="small-button"
                    >
                      {item.action}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section" id="proyek">
          <div className="container">
            <div className="section-row project-heading">
              <SectionHeading
                eyebrow="Karya Nyata TIFID"
                title="Proyek & Eksperimen"
              />
              <div className="filter-list" aria-label="Filter proyek">
                {(
                  [
                    ["all", "Semua"],
                    ["web", "Web App"],
                    ["infra", "Infrastruktur"],
                    ["tools", "Otomasi & Tools"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    className={projectFilter === value ? "filter-button active" : "filter-button"}
                    type="button"
                    key={value}
                    aria-pressed={projectFilter === value}
                    onClick={() => setProjectFilter(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="project-grid">
              {filteredProjects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-content">
                    <div className="project-meta">
                      <span>{project.label}</span>
                      <time>{project.date}</time>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="stack-tags">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-footer">
                    <button
                      type="button"
                      className="text-link"
                      onClick={() =>
                        setDetail({ title: project.title, body: project.detail })
                      }
                    >
                      Detail Arsitektur →
                    </button>
                    <span>{project.status}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section soft-section" id="artikel">
          <div className="container">
            <SectionHeading
              eyebrow="Catatan Teknis TIFID"
              title="Artikel & Tulisan Terbaru"
            />
            <div className="article-grid">
              {articles.map((article) => (
                <article className="article-card" key={article.title}>
                  <div>
                    <div className="article-meta">
                      <span>{article.category}</span>
                      <span>•</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                  </div>
                  <button
                    className="text-link"
                    type="button"
                    onClick={() =>
                      setDetail({ title: article.title, body: article.detail })
                    }
                  >
                    Baca Catatan Teknis →
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id="faq">
          <div className="container faq-container">
            <SectionHeading
              centered
              eyebrow="Pertanyaan Umum"
              title="FAQ Komunitas TIFID"
            />
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details className="faq-item" key={faq.question} open={index === 0}>
                  <summary>
                    {faq.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="kontak">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-copy">
                <span className="contact-eyebrow">{"// Pendaftaran & Proyek TIFID"}</span>
                <h2>Bergabung atau Ajukan Proyek ke TIFID</h2>
                <p>
                  Siapkan informasi pendaftaran anggota atau pengajuan proyek,
                  lalu lanjutkan bergabung ke Grup WhatsApp TIFID.
                </p>
                <a
                  className="button button-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka Grup WhatsApp Sekarang →
                </a>
                <small>Web: TIFID • Terhubung ke Database Komunitas (PostgreSQL)</small>
              </div>

              <div className="contact-form-panel">
                <div className="form-tabs" role="tablist" aria-label="Jenis formulir">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={formTab === "anggota"}
                    className={formTab === "anggota" ? "selected" : ""}
                    onClick={() => selectForm("anggota")}
                  >
                    1. Daftar Anggota
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={formTab === "proyek"}
                    className={formTab === "proyek" ? "selected" : ""}
                    onClick={() => selectForm("proyek")}
                  >
                    2. Ajukan Proyek
                  </button>
                </div>

                <form className="contact-form" onSubmit={handleFormSubmit}>
                  {formTab === "anggota" ? (
                    <>
                      <div className="form-grid">
                        <label>
                          Nama Lengkap
                          <input required name="nama" placeholder="Nama Anda" />
                        </label>
                        <label>
                          Asal Kampus / Jurusan
                          <input
                            required
                            name="kampus"
                            placeholder="Teknik Informatika"
                          />
                        </label>
                        <label>
                          No. WhatsApp Aktif
                          <input
                            required
                            name="whatsapp"
                            type="tel"
                            placeholder="08xxxxxxxxxx"
                          />
                        </label>
                        <label>
                          Divisi Minat
                          <select required name="divisi" defaultValue="">
                            <option value="" disabled>
                              Pilih divisi
                            </option>
                            {divisions.map((division) => (
                              <option key={division.number}>
                                {division.title.replace("Divisi ", "")}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <label>
                        Pesan / Topik Belajar
                        <textarea
                          required
                          name="pesan"
                          rows={3}
                          placeholder="Topik yang ingin dipelajari atau dikolaborasikan..."
                        />
                      </label>
                    </>
                  ) : (
                    <>
                      <div className="form-grid">
                        <label>
                          Nama Pengaju
                          <input required name="nama" placeholder="Nama Anda" />
                        </label>
                        <label>
                          Judul Proyek
                          <input
                            required
                            name="judul"
                            placeholder="Contoh: Sistem Absensi QR"
                          />
                        </label>
                        <label>
                          Kategori
                          <select required name="kategori" defaultValue="">
                            <option value="" disabled>
                              Pilih kategori
                            </option>
                            <option>Web App</option>
                            <option>Infrastruktur</option>
                            <option>Otomasi & Tools</option>
                          </select>
                        </label>
                        <label>
                          Tech Stack
                          <input
                            required
                            name="stack"
                            placeholder="Python, Next.js, Docker..."
                          />
                        </label>
                      </div>
                      <label>
                        Link GitHub / Demo (Opsional)
                        <input
                          name="link"
                          type="url"
                          placeholder="https://github.com/..."
                        />
                      </label>
                      <label>
                        Ringkasan Proyek
                        <textarea
                          required
                          name="ringkasan"
                          rows={3}
                          placeholder="Jelaskan tujuan proyek dan kolaborasi yang dibutuhkan..."
                        />
                      </label>
                    </>
                  )}
                  {formNotice && (
                    <p className="form-notice" role="status">
                      {formNotice}
                    </p>
                  )}
                  <button className="form-submit" type="submit" disabled={formSubmitting}>
                    {formSubmitting
                      ? "Mengirim..."
                      : formTab === "anggota"
                        ? "Simpan Pendaftaran & Lanjutkan →"
                        : "Kirim Pengajuan Proyek →"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <span className="footer-logo">
              <LogoMark />
            </span>
            <strong>TIFID</strong>
            <span>— Komunitas Mahasiswa IT Seluruh Indonesia</span>
          </div>
          <nav aria-label="Navigasi footer">
            <a href="#beranda">Atas ↑</a>
            <a href="#divisi">Divisi</a>
            <a href="#event">Event</a>
            <a href="#proyek">Proyek</a>
            <button
              type="button"
              onClick={() => {
                setLoginOpen(true);
                setLoginNotice("");
              }}
            >
              Login
            </button>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Grup WhatsApp
            </a>
          </nav>
        </div>
      </footer>

      {detail && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDetail(null);
          }}
        >
          <section
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <div className="modal-topline">
              <span>{"// Detail Teknis TIFID"}</span>
              <button
                type="button"
                aria-label="Tutup detail"
                onClick={() => setDetail(null)}
              >
                ×
              </button>
            </div>
            <h2 id="detail-title">{detail.title}</h2>
            <p>{detail.body}</p>
            <button
              className="small-button"
              type="button"
              onClick={() => setDetail(null)}
            >
              Tutup
            </button>
          </section>
        </div>
      )}

      {loginOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLoginOpen(false);
          }}
        >
          <section
            className="login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
          >
            <div className="modal-topline">
              <span>● // Portal Akses TIFID</span>
              <button
                type="button"
                aria-label="Tutup login"
                onClick={() => setLoginOpen(false)}
              >
                ×
              </button>
            </div>
            <h2 id="login-title">Masuk ke Akun TIFID</h2>
            <p className="login-description">
              Pilih mode akses pengurus komunitas atau anggota terdaftar.
            </p>
            <div className="login-tabs" role="tablist" aria-label="Jenis akun">
              <button
                type="button"
                role="tab"
                aria-selected={loginRole === "admin"}
                className={loginRole === "admin" ? "selected" : ""}
                onClick={() => {
                  setLoginRole("admin");
                  setLoginNotice("");
                }}
              >
                Pengurus / Admin
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={loginRole === "member"}
                className={loginRole === "member" ? "selected" : ""}
                onClick={() => {
                  setLoginRole("member");
                  setLoginNotice("");
                }}
              >
                Anggota TIFID
              </button>
            </div>
            <form className="login-form" onSubmit={handleLoginSubmit}>
              {loginRole === "admin" ? (
                <>
                  <label>
                    Email Pengurus
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="email@komunitas.id"
                    />
                  </label>
                  <label>
                    Kode Akses / Password
                    <input
                      name="password"
                      type="password"
                      required
                      placeholder="Masukkan kata sandi"
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    Nama Lengkap Terdaftar
                    <input name="nama" required placeholder="Nama lengkap" />
                  </label>
                  <label>
                    Nomor WhatsApp Terdaftar
                    <input
                      name="whatsapp"
                      type="tel"
                      required
                      placeholder="08xxxxxxxxxx"
                    />
                  </label>
                </>
              )}
              {loginNotice && (
                <p className="form-notice" role="status">
                  {loginNotice}
                </p>
              )}
              <button className="form-submit" type="submit" disabled={loginSubmitting}>
                {loginSubmitting
                  ? "Memverifikasi..."
                  : `Masuk ${loginRole === "admin" ? "sebagai Pengurus" : "ke Portal Anggota"} →`}
              </button>
            </form>
            <p className="login-register">
              Belum terdaftar di TIFID?{" "}
              <a
                href="#kontak"
                onClick={() => {
                  setLoginOpen(false);
                  selectForm("anggota");
                }}
              >
                Daftar Anggota →
              </a>
            </p>
          </section>
        </div>
      )}
    </>
  );
}
