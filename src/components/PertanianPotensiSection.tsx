"use client";

import { motion } from "framer-motion";
import {
  Droplets,
  HeartHandshake,
  Leaf,
  Sprout,
  Store,
  Tractor,
  Sun,
  Wheat,
} from "lucide-react";
import { PERTANIAN_UNGGULAN, POTENSI_DESA } from "@/data/desa";

const komoditasIconMap = {
  wheat: Wheat,
  sprout: Sprout,
  leaf: Leaf,
  sun: Sun,
  droplets: Droplets,
};

const potensiIconMap = {
  sprout: Sprout,
  store: Store,
  tractor: Tractor,
  "heart-handshake": HeartHandshake,
};

export default function PertanianPotensiSection() {
  return (
    <section id="potensi-desa" className="py-20 sm:py-28 bg-[#f8f7f2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Potensi Pertanian Sumbergandu — Asymmetric Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-3">
              Sektor Unggulan Desa
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight leading-tight mb-3">
              {PERTANIAN_UNGGULAN.judul}
            </h2>
            <p className="text-base font-medium text-[#7a5c3e] mb-6">
              {PERTANIAN_UNGGULAN.subjudul}
            </p>
            <p className="text-[#4c5950] leading-relaxed mb-8">
              {PERTANIAN_UNGGULAN.narasi}
            </p>

            {/* Timeline Siklus Pertanian — layout daftar editorial, bukan card */}
            <div className="border-t border-[#d8d2c2]">
              {PERTANIAN_UNGGULAN.tahapanAktivitas.map((tahap, idx) => (
                <div
                  key={tahap.judul}
                  className="py-4 border-b border-[#d8d2c2] flex gap-4"
                >
                  <span className="text-xs font-bold text-[#1f4531] tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#19221c]">
                      {tahap.judul}
                    </h3>
                    <p className="text-sm text-[#4c5950] mt-1 leading-relaxed">
                      {tahap.deskripsi}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4"
          >
            <div className="sm:col-span-7 rounded-2xl overflow-hidden bg-[#efece3] aspect-[4/3] sm:aspect-[4/4.4]">
              <img
                src={PERTANIAN_UNGGULAN.fotoUtama}
                alt={PERTANIAN_UNGGULAN.altUtama}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="sm:col-span-5 flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden bg-[#efece3] aspect-[4/3]">
                <img
                  src={PERTANIAN_UNGGULAN.fotoSekunder}
                  alt={PERTANIAN_UNGGULAN.altSekunder}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex-1 rounded-2xl bg-[#173425] text-[#f8f7f2] p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#cad8cb]">
                    Ketahanan Pangan
                  </span>
                  <p className="text-lg font-semibold mt-2 leading-snug">
                    Lima Komoditas Utama Penopang Ekonomi Petani
                  </p>
                </div>
                <p className="text-xs text-[#e4dec9]/85 mt-4 leading-relaxed">
                  Pola tanam terpadu menjaga kesuburan tanah sekaligus menjamin
                  keberlanjutan pangan desa sepanjang tahun.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Komoditas Pertanian Band */}
        <div className="bg-[#efece3] rounded-2xl p-6 sm:p-8 border border-[#dfd9c8] mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-lg font-bold text-[#19221c]">
              Komoditas Pertanian Desa Sumbergandu
            </h3>
            <span className="text-xs text-[#4c5950]">
              Tanaman Pangan Utama & Palawija Lokal
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PERTANIAN_UNGGULAN.komoditas.map((item, idx) => {
              const Icon = komoditasIconMap[item.ikon];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-[#f8f7f2] rounded-xl p-5 border border-[#dfd9c8]"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#1f4531]/10 text-[#1f4531] flex items-center justify-center mb-3.5">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="text-base font-bold text-[#19221c]">
                    {item.nama}
                  </h4>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7a5c3e] mt-0.5 mb-2">
                    {item.peran}
                  </p>
                  <p className="text-xs text-[#4c5950] leading-relaxed">
                    {item.deskripsi}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Ragam Potensi Desa Lainnya */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
              Ragam Potensi Lokal
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#19221c] tracking-tight">
              Pilar Ekonomi & Usaha Masyarakat
            </h3>
          </div>
          <p className="text-sm text-[#4c5950] max-w-md">
            Sinergi sektor pertanian, perdagangan pasar desa, peternakan warga, dan
            usaha kuliner membentuk kemandirian ekonomi Desa Sumbergandu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POTENSI_DESA.map((item, idx) => {
            const Icon = potensiIconMap[item.ikon];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl overflow-hidden bg-[#efece3]/65 border border-[#dfd9c8] hover:border-[#6e9478] transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#e4dec9]">
                  <img
                    src={item.foto}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="w-9 h-9 rounded-lg bg-[#1f4531] text-[#f8f7f2] flex items-center justify-center mb-3.5">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <h4 className="text-base font-bold text-[#19221c] mb-2">
                    {item.judul}
                  </h4>
                  <p className="text-sm text-[#4c5950] leading-relaxed">
                    {item.ringkasan}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
