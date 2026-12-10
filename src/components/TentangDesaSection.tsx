"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { PROFIL_DESA } from "@/data/desa";

export default function TentangDesaSection() {
  return (
    <section id="profil-desa" className="py-20 sm:py-28 bg-[#f8f7f2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#efece3] aspect-[4/3] shadow-sm">
              <img
                src={PROFIL_DESA.foto}
                alt={PROFIL_DESA.alt}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#173425]/92 text-[#f8f7f2] px-4 py-3 rounded-xl">
                <div className="flex items-center gap-2 text-xs text-[#cad8cb] uppercase tracking-wider mb-0.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Profil Geografis</span>
                </div>
                <p className="text-sm font-medium">
                  Permukiman Asri & Hamparan Pertanian Jawa Timur
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-3">
              {PROFIL_DESA.subjudul}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight mb-6">
              {PROFIL_DESA.judul}
            </h2>

            <div className="space-y-4 text-[#4c5950] leading-relaxed text-base mb-8">
              {PROFIL_DESA.paragraf.map((teks, idx) => (
                <p key={idx}>{teks}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#d8d2c2] mb-8">
              {PROFIL_DESA.faktaWilayah.map((item) => (
                <div
                  key={item.label}
                  className="py-3.5 pr-4 border-b border-[#d8d2c2]"
                >
                  <dt className="text-xs uppercase tracking-wider text-[#4c5950]">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#19221c] mt-0.5">
                    {item.nilai}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href="#statistik"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1f4531] text-[#f8f7f2] text-sm font-semibold hover:bg-[#173425] transition-colors"
            >
              <span>Selengkapnya</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
