import Link from "next/link";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { prisma } from "@/lib/prisma";
import { fallbackArticles } from "@/lib/tifid-data";

export const dynamic = "force-dynamic";

export default async function ArtikelPage() {
  let articles = fallbackArticles;

  try {
    const dbArticles = await prisma.article.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
    if (dbArticles.length > 0) {
      articles = dbArticles;
    }
  } catch {
    // Fallback to static articles
  }

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-160px)] py-14">
        <div className="container">
          <div className="mb-10">
            <span className="section-eyebrow">{"// Catatan Teknis TIFID"}</span>
            <h1 className="mt-2 text-3xl font-bold text-tifid-dark md:text-4xl">
              Artikel & Dokumentasi Teknis
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-tifid-dark/75">
              Pembelajaran praktis seputar deployment cloud, arsitektur database, dan otomasi dari anggota TIFID.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {articles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-tifid-primary">
                    <span>{article.category}</span>
                    <span>•</span>
                    <span className="text-tifid-dark/60">{article.readingTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-tifid-dark">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-tifid-dark/75">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-tifid-dark/10 pt-4">
                  <Link
                    href={`/artikel/${article.slug}`}
                    className="text-sm font-bold text-tifid-primary hover:underline"
                  >
                    Baca Selengkapnya →
                  </Link>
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
