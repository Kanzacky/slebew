import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Desa Sumbergandu | Kecamatan Pilangkenceng, Kabupaten Madiun",
  description:
    "Website profil resmi Desa Sumbergandu, Kecamatan Pilangkenceng, Kabupaten Madiun, Provinsi Jawa Timur. Mengenal potensi pertanian, Pasar Desa, direktori UMKM, pemerintahan desa, dan kehidupan sosial masyarakat.",
  keywords: [
    "Desa Sumbergandu",
    "Kecamatan Pilangkenceng",
    "Kabupaten Madiun",
    "Jawa Timur",
    "Profil Desa Sumbergandu",
    "Pasar Desa Sumbergandu",
    "UMKM Sumbergandu",
  ],
  openGraph: {
    title: "Desa Sumbergandu — Kecamatan Pilangkenceng, Kabupaten Madiun",
    description:
      "Profil resmi Desa Sumbergandu: sektor pertanian, pasar desa, direktori usaha lokal, pemerintahan, dan kehidupan masyarakat.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="antialiased bg-[#f8f7f2] text-[#19221c]">{children}</body>
    </html>
  );
}
