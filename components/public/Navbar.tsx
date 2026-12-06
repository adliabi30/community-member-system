"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const whatsappUrl = "https://chat.whatsapp.com/DXE4yO37ku5Hmrzh4KWTra";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Event", href: "/event" },
  { label: "Proyek", href: "/projek" },
  { label: "Artikel", href: "/artikel" },
  { label: "FAQ", href: "/faq" },
];

export function TifidLogoMark() {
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

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="top-stripe" />
      <header className="site-header">
        <div className="container nav-content">
          <Link className="brand" href="/" aria-label="TIFID, Beranda">
            <span className="brand-logo">
              <TifidLogoMark />
            </span>
            <span className="brand-copy">
              <strong>TIFID</strong>
              <small>TIFID • INDONESIA</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "text-tifid-primary font-bold" : ""}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link className="login-nav-button" href="/login">
              ↗ Login
            </Link>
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
            <Link className="login-nav-button" href="/login">
              Login
            </Link>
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
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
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
    </>
  );
}
