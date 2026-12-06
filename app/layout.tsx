import type { Metadata } from "next";
import AuthProvider from "@/components/AuthProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "TIFID | Komunitas Mahasiswa IT Seluruh Indonesia",
  description:
    "Ruang belajar, riset, event, dan kolaborasi pengembangan perangkat lunak modern.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
