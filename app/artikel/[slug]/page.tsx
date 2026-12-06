import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { prisma } from "@/lib/prisma";
import { fallbackArticles } from "@/lib/tifid-data";

export const dynamic = "force-dynamic";

export default async function ArtikelDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  let article:
    | {
        title: string;
        category: string;
        readingTime: string;
        excerpt: string;
        content: string;
      }
    | undefined;

  try {
    const dbArticle = await prisma.article.findUnique({
      where: { slug: params.slug },
    });
    if (dbArticle && dbArticle.published) {
      article = dbArticle;
    }
  } catch {
    // Fallback below
  }

  if (!article) {
    article = fallbackArticles.find((item) => item.slug === params.slug);
  }

  if (!article) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-160px)] py-14">
        <article className="container max-w-3xl">
          <Link
            href="/artikel"
            className="text-xs font-bold text-tifid-primary hover:underline"
          >
            ← Kembali ke Daftar Artikel
          </Link>

          <div className="mt-6 rounded-2xl border border-tifid-dark/12 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-tifid-primary">
              <span>{article.category}</span>
              <span>•</span>
              <span className="text-tifid-dark/60">{article.readingTime}</span>
            </div>
            <h1 className="mt-3 text-2xl font-bold leading-snug text-tifid-dark md:text-3xl">
              {article.title}
            </h1>
            <p className="mt-3 border-b border-tifid-dark/10 pb-5 text-base text-tifid-dark/75">
              {article.excerpt}
            </p>
            <div className="mt-6 space-y-4 whitespace-pre-line text-sm leading-relaxed text-tifid-ink">
              {article.content}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
