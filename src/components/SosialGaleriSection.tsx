"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALERI_DESA, GaleriItem, SOSIAL_BUDAYA } from "@/data/desa";

export default function SosialGaleriSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GaleriItem | null =
    selectedIndex !== null ? GALERI_DESA[selectedIndex] : null;

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALERI_DESA.length) % GALERI_DESA.length
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALERI_DESA.length
    );
  };

  return (
    <section id="galeri" className="py-20 sm:py-28 bg-[#f8f7f2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Bagian 1: Kehidupan Sosial & Budaya — Editorial Storytelling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
              Kehidupan Sosial & Budaya
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight">
              Kebersamaan Warga Sumbergandu
            </h2>
          </div>
          <p className="lg:col-span-5 text-[#4c5950] leading-relaxed">
            Nilai gotong royong, aktivitas keagamaan, peran generasi muda, serta
            kegiatan pertanian bersama terus dirawat sebagai penopang harmoni sosial
            masyarakat desa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pb-20 border-b border-[#d8d2c2]">
          {SOSIAL_BUDAYA.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group"
            >
              <div className="rounded-xl overflow-hidden bg-[#efece3] aspect-[16/10] mb-4">
                <img
                  src={item.foto}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7a5c3e]">
                {item.kategori}
              </span>
              <h3 className="text-lg font-bold text-[#19221c] mt-1 mb-2">
                {item.judul}
              </h3>
              <p className="text-sm text-[#4c5950] leading-relaxed">
                {item.cerita}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Bagian 2: Galeri Desa (Masonry Grid + Lightbox) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="pt-20 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
              Dokumentasi Visual
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#19221c] tracking-tight">
              Galeri Desa Sumbergandu
            </h3>
          </div>
          <p className="text-sm text-[#4c5950]">
            Klik salah satu foto untuk memperbesar tampilan galeri.
          </p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALERI_DESA.map((item, idx) => {
            const aspectClass =
              item.rasio === "portrait"
                ? "aspect-[4/5]"
                : item.rasio === "square"
                ? "aspect-square"
                : "aspect-[16/10]";
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                className="group relative block w-full text-left break-inside-avoid rounded-2xl overflow-hidden bg-[#efece3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f4531]"
              >
                <div className={`w-full ${aspectClass} overflow-hidden`}>
                  <img
                    src={item.foto}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2218]/85 via-[#0f2218]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#f8f7f2]/18 border border-[#f8f7f2]/30 text-[#f8f7f2] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-[#f8f7f2]">
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#cad8cb] font-semibold">
                    {item.kategori}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold mt-0.5">
                    {item.judul}
                  </h4>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0f2218]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.judul}
          >
            <div
              className="relative max-w-4xl w-full bg-[#173425] rounded-2xl overflow-hidden border border-[#f8f7f2]/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#0f2218]/80 text-[#f8f7f2] hover:bg-[#0f2218] flex items-center justify-center transition-colors"
                aria-label="Tutup galeri"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#0f2218]">
                <img
                  src={selectedItem.foto}
                  alt={selectedItem.alt}
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0f2218]/75 text-[#f8f7f2] hover:bg-[#0f2218] flex items-center justify-center transition-colors"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0f2218]/75 text-[#f8f7f2] hover:bg-[#0f2218] flex items-center justify-center transition-colors"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 text-[#f8f7f2]">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#8db596] font-semibold">
                  {selectedItem.kategori}
                </span>
                <h4 className="text-lg font-bold mt-1">{selectedItem.judul}</h4>
                <p className="text-sm text-[#e4dec9]/90 mt-1">
                  {selectedItem.deskripsi}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
