"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ChevronDown, MapPin } from "lucide-react";
import { HERO_DATA, IDENTITAS_DESA } from "@/data/desa";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      id="beranda"
      ref={containerRef}
      className="relative min-h-[92vh] sm:min-h-screen flex items-end pb-20 sm:pb-24 pt-28 overflow-hidden bg-[#0f2218]"
    >
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -top-12 -bottom-12 pointer-events-none"
      >
        <img
          src={HERO_DATA.foto}
          alt={HERO_DATA.alt}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2218]/92 via-[#0f2218]/52 to-[#0f2218]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2218]/75 via-[#0f2218]/25 to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#f8f7f2]/12 border border-[#f8f7f2]/25 text-[#e4dec9] text-xs font-semibold tracking-[0.18em] uppercase mb-6"
          >
            <MapPin className="w-3.5 h-3.5 text-[#8db596]" />
            <span>{HERO_DATA.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f8f7f2] tracking-tight leading-[1.08] mb-6"
          >
            {HERO_DATA.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg text-[#e4dec9]/95 leading-relaxed max-w-2xl mb-9"
          >
            {HERO_DATA.deskripsi}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#potensi-desa"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#f8f7f2] text-[#173425] font-semibold text-sm hover:bg-[#e4dec9] transition-all duration-200 shadow-sm"
            >
              <span>Jelajahi Desa</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#profil-desa"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#f8f7f2]/45 text-[#f8f7f2] font-medium text-sm hover:bg-[#f8f7f2]/12 transition-all duration-200"
            >
              <span>Tentang Kami</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-14 pt-6 border-t border-[#f8f7f2]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#e4dec9]/85"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              {IDENTITAS_DESA.kecamatan}, {IDENTITAS_DESA.kabupaten},{" "}
              {IDENTITAS_DESA.provinsi}
            </span>
            <span className="hidden sm:inline text-[#f8f7f2]/35">|</span>
            <span>
              Luas Wilayah: {IDENTITAS_DESA.luasWilayah} ({IDENTITAS_DESA.sumberLuas})
            </span>
          </div>
          <a
            href="#profil-desa"
            className="inline-flex items-center gap-2 text-[#e4dec9] hover:text-white transition-colors self-start sm:self-auto"
          >
            <span className="tracking-wider uppercase text-[11px]">Gulir ke bawah</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
