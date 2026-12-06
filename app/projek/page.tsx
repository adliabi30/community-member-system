import Link from "next/link";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { prisma } from "@/lib/prisma";
import { fallbackProjects } from "@/lib/tifid-data";

export const dynamic = "force-dynamic";

const categoryLabel: Record<string, string> = {
  web: "Web App",
  infra: "Infrastruktur",
  tools: "Otomasi & Tools",
};

export default async function ProjekPage({
  searchParams,
}: {
  searchParams: { kategori?: string };
}) {
  const activeCategory = searchParams.kategori || "all";
  let projects = fallbackProjects;

  try {
    const dbProjects = await prisma.projectSubmission.findMany({
      where: { status: { in: ["APPROVED", "LIVE"] } },
      orderBy: { createdAt: "desc" },
    });
    if (dbProjects.length > 0) {
      projects = dbProjects;
    }
  } catch {
    // Fallback to showcase projects
  }

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-160px)] py-14">
        <div className="container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-eyebrow">{"// Karya Nyata TIFID"}</span>
              <h1 className="mt-2 text-3xl font-bold text-tifid-dark md:text-4xl">
                Proyek & Eksperimen Komunitas
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-tifid-dark/75">
                Daftar proyek kolaborasi dan tools open-source yang dibangun anggota TIFID.
              </p>
            </div>
            <Link
              href="/#kontak"
              className="rounded-xl bg-tifid-primary px-4 py-2.5 text-sm font-bold text-tifid-deep transition hover:bg-tifid-accent"
            >
              Ajukan Proyek Baru →
            </Link>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {[
              ["all", "Semua"],
              ["web", "Web App"],
              ["infra", "Infrastruktur"],
              ["tools", "Otomasi & Tools"],
            ].map(([key, label]) => (
              <Link
                key={key}
                href={key === "all" ? "/projek" : `/projek?kategori=${key}`}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeCategory === key
                    ? "bg-tifid-dark text-white"
                    : "border border-tifid-dark/15 bg-white text-tifid-dark hover:border-tifid-primary"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-tifid-soft px-3 py-1 font-bold text-tifid-dark">
                      {categoryLabel[project.category] ?? project.category}
                    </span>
                    <span className="font-mono font-semibold text-tifid-primary">
                      ● {project.status}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-tifid-dark">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-tifid-dark/75">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.split(",").map((stack) => (
                      <span
                        key={stack}
                        className="rounded-md bg-tifid-surface px-2.5 py-1 font-mono text-[11px] font-medium text-tifid-dark/80"
                      >
                        {stack.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-tifid-dark/10 pt-4 text-xs">
                  <span className="text-tifid-dark/65">
                    Oleh: {project.submitterName}
                  </span>
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-tifid-primary hover:underline"
                    >
                      Lihat Repo →
                    </a>
                  ) : (
                    <span className="text-tifid-dark/50">Internal TIFID</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
