import Link from "next/link";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { tifidFaqs } from "@/lib/tifid-data";

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-160px)] py-14">
        <div className="container max-w-3xl">
          <div className="mb-10 text-center">
            <span className="section-eyebrow">{"// Pertanyaan Umum"}</span>
            <h1 className="mt-2 text-3xl font-bold text-tifid-dark md:text-4xl">
              FAQ Komunitas TIFID
            </h1>
            <p className="mt-2 text-sm text-tifid-dark/75">
              Jawaban atas pertanyaan yang sering diajukan calon anggota maupun kolaborator proyek.
            </p>
          </div>

          <div className="faq-list">
            {tifidFaqs.map((faq, index) => (
              <details className="faq-item" key={faq.question} open={index === 0}>
                <summary>
                  {faq.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-tifid-primary/25 bg-white p-6 text-center">
            <h2 className="text-lg font-bold text-tifid-dark">
              Masih punya pertanyaan lain?
            </h2>
            <p className="mt-1 text-sm text-tifid-dark/70">
              Langsung isi formulir pendaftaran atau hubungi pengurus melalui beranda TIFID.
            </p>
            <Link
              href="/#kontak"
              className="mt-4 inline-block rounded-xl bg-tifid-primary px-5 py-2.5 text-sm font-bold text-tifid-deep hover:bg-tifid-accent"
            >
              Ke Formulir Kontak →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
