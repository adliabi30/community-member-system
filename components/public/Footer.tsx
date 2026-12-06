import Link from "next/link";
import { TifidLogoMark } from "@/components/public/Navbar";

const whatsappUrl = "https://chat.whatsapp.com/DXE4yO37ku5Hmrzh4KWTra";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <span className="footer-logo">
            <TifidLogoMark />
          </span>
          <strong>TIFID</strong>
          <span>— Komunitas Mahasiswa IT Seluruh Indonesia</span>
        </div>
        <nav aria-label="Navigasi footer">
          <Link href="/">Beranda</Link>
          <Link href="/event">Event</Link>
          <Link href="/projek">Proyek</Link>
          <Link href="/artikel">Artikel</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/login">Login</Link>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Grup WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
