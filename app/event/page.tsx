import Link from "next/link";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { prisma } from "@/lib/prisma";
import { fallbackEvents } from "@/lib/tifid-data";

export const dynamic = "force-dynamic";

export default async function EventPage() {
  let events = fallbackEvents;

  try {
    const dbEvents = await prisma.event.findMany({
      orderBy: { eventDate: "asc" },
    });
    if (dbEvents.length > 0) {
      events = dbEvents;
    }
  } catch {
    // Fallback to static showcase events when DB is not yet migrated
  }

  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-160px)] py-14">
        <div className="container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-eyebrow">{"// Agenda Sesi TIFID"}</span>
              <h1 className="mt-2 text-3xl font-bold text-tifid-dark md:text-4xl">
                Event & Workshop Komunitas
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-tifid-dark/75">
                Sesi live lab, praktik otomasi, serta pameran karya mahasiswa IT lintas kampus.
              </p>
            </div>
            <Link
              href="/#kontak"
              className="rounded-xl bg-tifid-primary px-4 py-2.5 text-sm font-bold text-tifid-deep transition hover:bg-tifid-accent"
            >
              Daftar Anggota / Sesi →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-tifid-dark/12 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-tifid-soft px-3 py-1 font-bold text-tifid-dark">
                      {item.label}
                    </span>
                    <span className="font-mono text-tifid-dark/65">
                      {item.scheduleText}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-tifid-dark">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-tifid-dark/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-tifid-dark/10 pt-4 text-xs">
                  <div className="text-tifid-dark/65">Lokasi: {item.location}</div>
                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={`font-semibold ${
                        item.isOpen ? "text-emerald-700" : "text-amber-700"
                      }`}
                    >
                      {item.isOpen ? "● Pendaftaran Dibuka" : "● Sesi Ditutup"}
                    </span>
                    <Link
                      href="/#kontak"
                      className="rounded-lg border border-tifid-primary/30 px-3 py-1.5 font-bold text-tifid-primary hover:bg-tifid-soft/50"
                    >
                      Ikuti Sesi
                    </Link>
                  </div>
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
