"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  ClipboardCheck,
  FileText,
  Quote,
  Users,
} from "lucide-react";
import { IDENTITAS_DESA, PEMERINTAHAN_DESA } from "@/data/desa";

type GovTab = "sambutan" | "struktur" | "pelayanan";

export default function PemerintahanSection() {
  const [activeTab, setActiveTab] = useState<GovTab>("sambutan");

  return (
    <section
      id="pemerintahan"
      className="py-20 sm:py-28 bg-[#efece3] border-y border-[#dfd9c8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
            Tata Kelola & Layanan Publik
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight mb-3">
            {PEMERINTAHAN_DESA.judul}
          </h2>
          <p className="text-[#4c5950] leading-relaxed">
            {PEMERINTAHAN_DESA.subjudul}. Seluruh nama pejabat dan struktur organisasi
            menunggu pengisian data resmi Pemerintah Desa Sumbergandu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Foto Kantor Desa + Dokumentasi Kegiatan */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl overflow-hidden bg-[#e4dec9] aspect-[4/3] shadow-sm">
              <img
                src={PEMERINTAHAN_DESA.fotoKantor}
                alt={PEMERINTAHAN_DESA.altKantor}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-[#f8f7f2] rounded-2xl p-5 border border-[#dfd9c8]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1f4531] mb-2">
                <Building2 className="w-4 h-4" />
                <span>Kantor Desa Sumbergandu</span>
              </div>
              <p className="text-sm text-[#4c5950] leading-relaxed">
                {IDENTITAS_DESA.alamatLengkap}
              </p>
              <p className="text-xs text-[#7a5c3e] mt-2 font-medium">
                Jam Pelayanan: {IDENTITAS_DESA.kontak.jamLayanan}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {PEMERINTAHAN_DESA.dokumentasiKegiatan.map((dok) => (
                <div
                  key={dok.judul}
                  className="rounded-xl overflow-hidden bg-[#f8f7f2] border border-[#dfd9c8]"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={dok.foto}
                      alt={dok.judul}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs font-bold text-[#19221c]">
                      {dok.judul}
                    </h4>
                    <p className="text-[11px] text-[#4c5950] mt-0.5 line-clamp-2">
                      {dok.keterangan}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Panel Sambutan, Struktur Organisasi & Pelayanan */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 bg-[#f8f7f2] rounded-2xl border border-[#dfd9c8] p-6 sm:p-8"
          >
            <div className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-[#dfd9c8]">
              <button
                type="button"
                onClick={() => setActiveTab("sambutan")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "sambutan"
                    ? "bg-[#1f4531] text-[#f8f7f2]"
                    : "bg-[#efece3] text-[#4c5950] hover:text-[#19221c]"
                }`}
              >
                <Quote className="w-4 h-4" />
                <span>Sambutan Kepala Desa</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("struktur")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "struktur"
                    ? "bg-[#1f4531] text-[#f8f7f2]"
                    : "bg-[#efece3] text-[#4c5950] hover:text-[#19221c]"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Struktur & Perangkat Desa</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("pelayanan")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === "pelayanan"
                    ? "bg-[#1f4531] text-[#f8f7f2]"
                    : "bg-[#efece3] text-[#4c5950] hover:text-[#19221c]"
                }`}
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Pelayanan Masyarakat</span>
              </button>
            </div>

            {activeTab === "sambutan" && (
              <div>
                <span className="inline-block text-[11px] font-medium px-2.5 py-1 rounded bg-[#efece3] text-[#7a5c3e] mb-4">
                  {PEMERINTAHAN_DESA.sambutan.statusData}
                </span>
                <h3 className="text-xl font-bold text-[#19221c] mb-4">
                  {PEMERINTAHAN_DESA.sambutan.judul}
                </h3>
                <blockquote className="text-[#4c5950] leading-relaxed italic border-l-2 border-[#1f4531] pl-5 py-1 mb-6">
                  &ldquo;{PEMERINTAHAN_DESA.sambutan.isi}&rdquo;
                </blockquote>
                <div className="pt-4 border-t border-[#dfd9c8]">
                  <p className="text-sm font-bold text-[#19221c]">
                    {PEMERINTAHAN_DESA.sambutan.namaKepalaDesa}
                  </p>
                  <p className="text-xs text-[#4c5950]">
                    {PEMERINTAHAN_DESA.sambutan.jabatan}
                  </p>
                </div>
              </div>
            )}

            {activeTab === "struktur" && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl font-bold text-[#19221c]">
                    Struktur Organisasi & Perangkat Desa
                  </h3>
                  <span className="text-xs text-[#7a5c3e] font-medium">
                    Data resmi menunggu SK terbaru
                  </span>
                </div>
                <div className="divide-y divide-[#dfd9c8] border-y border-[#dfd9c8]">
                  {PEMERINTAHAN_DESA.strukturOrganisasi.map((perangkat) => (
                    <div
                      key={perangkat.jabatan}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#2b5b41] font-semibold block">
                          {perangkat.tingkat}
                        </span>
                        <span className="text-sm font-semibold text-[#19221c]">
                          {perangkat.jabatan}
                        </span>
                      </div>
                      <span className="text-xs sm:text-sm text-[#7a5c3e] italic">
                        {perangkat.nama}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "pelayanan" && (
              <div>
                <h3 className="text-xl font-bold text-[#19221c] mb-4">
                  Informasi Pelayanan Masyarakat
                </h3>
                <div className="space-y-4">
                  {PEMERINTAHAN_DESA.layananMasyarakat.map((layanan) => (
                    <div
                      key={layanan.judul}
                      className="p-4 rounded-xl bg-[#efece3]/65 border border-[#dfd9c8] flex items-start gap-3.5"
                    >
                      <FileText className="w-5 h-5 text-[#1f4531] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-[#19221c]">
                          {layanan.judul}
                        </h4>
                        <p className="text-sm text-[#4c5950] mt-1 leading-relaxed">
                          {layanan.deskripsi}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
