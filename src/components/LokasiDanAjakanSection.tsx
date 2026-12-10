"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { AJAKAN_DATA, IDENTITAS_DESA } from "@/data/desa";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] sm:h-[420px] rounded-2xl bg-[#e4dec9] flex items-center justify-center text-sm text-[#4c5950]">
      Memuat peta interaktif Desa Sumbergandu...
    </div>
  ),
});

export default function LokasiDanAjakanSection() {
  return (
    <>
      {/* Section Ajakan */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-[#173425] text-[#f8f7f2]">
        <img
          src={AJAKAN_DATA.foto}
          alt="Suasana persawahan Desa Sumbergandu"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2218]/92 via-[#173425]/82 to-[#173425]/70" />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8db596] mb-4">
              Partisipasi & Kebersamaan
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
              {AJAKAN_DATA.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#e4dec9]/90 leading-relaxed max-w-2xl mx-auto mb-9">
              {AJAKAN_DATA.deskripsi}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#umkm"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#f8f7f2] text-[#173425] font-semibold text-sm hover:bg-[#e4dec9] transition-colors"
              >
                <span>Dukung UMKM Lokal</span>
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#f8f7f2]/40 text-[#f8f7f2] font-medium text-sm hover:bg-[#f8f7f2]/10 transition-colors"
              >
                <span>Lihat Peta & Kontak</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Peta Lokasi Desa */}
      <section
        id="kontak"
        className="py-20 sm:py-28 bg-[#efece3] border-b border-[#dfd9c8]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
                Peta Lokasi Wilayah
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight mb-4">
                Lokasi Desa Sumbergandu
              </h2>
              <p className="text-[#4c5950] leading-relaxed mb-6">
                Terletak di wilayah {IDENTITAS_DESA.kecamatan},{" "}
                {IDENTITAS_DESA.kabupaten}, Provinsi {IDENTITAS_DESA.provinsi},
                Desa Sumbergandu mudah dijangkau melalui jalur utama kecamatan dan
                terhubung langsung dengan sentra aktivitas warga sekitar.
              </p>

              <div className="space-y-3 border-t border-[#d5cebc] pt-5 mb-7 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-[#1f4531] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#19221c] block">
                      Alamat Administratif
                    </span>
                    <span className="text-[#4c5950]">
                      {IDENTITAS_DESA.alamatLengkap}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Navigation className="w-4.5 h-4.5 text-[#1f4531] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#19221c] block">
                      Koordinat Geografis
                    </span>
                    <span className="text-[#4c5950] tabular-nums">
                      {IDENTITAS_DESA.koordinat.lat},{" "}
                      {IDENTITAS_DESA.koordinat.lng}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={IDENTITAS_DESA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1f4531] text-[#f8f7f2] font-semibold text-sm hover:bg-[#173425] transition-colors"
              >
                <span>Lihat Lokasi</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-7"
            >
              <InteractiveMap />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
