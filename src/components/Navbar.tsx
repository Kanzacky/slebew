"use client";

import { useEffect, useState } from "react";
import { Menu, Sprout, X } from "lucide-react";
import { IDENTITAS_DESA } from "@/data/desa";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f8f7f2]/95 backdrop-blur-md border-b border-[#d8d2c2] shadow-sm text-[#19221c]"
          : "bg-gradient-to-b from-[#0f2218]/75 via-[#0f2218]/35 to-transparent text-[#f8f7f2]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between">
        <a
          href="#beranda"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Beranda Desa Sumbergandu"
        >
          <span
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
              scrolled
                ? "bg-[#1f4531] text-[#f8f7f2]"
                : "bg-[#f8f7f2]/15 border border-[#f8f7f2]/30 text-[#f8f7f2]"
            }`}
          >
            <Sprout className="w-5 h-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm sm:text-base font-semibold tracking-tight">
              {IDENTITAS_DESA.nama}
            </span>
            <span
              className={`block text-[11px] tracking-wide uppercase ${
                scrolled ? "text-[#4c5950]" : "text-[#e4dec9]"
              }`}
            >
              {IDENTITAS_DESA.kecamatan}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
          {IDENTITAS_DESA.navigasi.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:transition-all hover:after:w-full ${
                scrolled
                  ? "text-[#19221c]/85 hover:text-[#1f4531] after:bg-[#1f4531]"
                  : "text-[#f8f7f2]/90 hover:text-white after:bg-[#e4dec9]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled
              ? "text-[#19221c] hover:bg-[#efece3]"
              : "text-[#f8f7f2] hover:bg-white/10"
          }`}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#f8f7f2] text-[#19221c] border-b border-[#d8d2c2] shadow-lg">
          <nav className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
            {IDENTITAS_DESA.navigasi.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#19221c] hover:bg-[#efece3] hover:text-[#1f4531] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
