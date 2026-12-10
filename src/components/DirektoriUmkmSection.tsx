"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Phone,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { DIREKTORI_USAHA, KategoriUsaha } from "@/data/desa";

const KATEGORI_TABS: Array<"Semua" | KategoriUsaha> = [
  "Semua",
  "Kuliner",
  "UMKM",
  "Toko",
  "Usaha Jasa",
];

export default function DirektoriUmkmSection() {
  const [kategoriAktif, setKategoriAktif] = useState<"Semua" | KategoriUsaha>("Semua");
  const [tampilkanSemua, setTampilkanSemua] = useState(false);

  const filtered =
    kategoriAktif === "Semua"
      ? DIREKTORI_USAHA
      : DIREKTORI_USAHA.filter((item) => item.kategori === kategoriAktif);

  const visibleItems =
    kategoriAktif === "Semua" && !tampilkanSemua ? filtered.slice(0, 6) : filtered;

  return (
    <section id="umkm" className="py-20 sm:py-28 bg-[#f8f7f2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
              Direktori Usaha Lokal
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight mb-3">
              UMKM & Usaha Masyarakat Sumbergandu
            </h2>
            <p className="text-[#4c5950] leading-relaxed">
              Katalog awal usaha warga yang dipisahkan menurut kategori UMKM, kuliner,
              toko, dan usaha jasa. Daftar berikut merupakan data temuan awal untuk
              keperluan verifikasi bersama pemilik usaha.
            </p>
          </div>

          <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-[#efece3] border border-[#dfd9c8] text-xs text-[#4c5950] max-w-md">
            <AlertCircle className="w-4 h-4 text-[#7a5c3e] shrink-0 mt-0.5" />
            <span>
              Status <strong>Data Awal</strong> berarti usaha sedang dalam tahap
              konfirmasi klasifikasi dan persetujuan pencantuman kontak pemilik.
            </span>
          </div>
        </motion.div>

        {/* Filter Kategori */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 pb-4 border-b border-[#d8d2c2]"
          role="tablist"
          aria-label="Filter Kategori Usaha"
        >
          {KATEGORI_TABS.map((tab) => {
            const active = kategoriAktif === tab;
            const count =
              tab === "Semua"
                ? DIREKTORI_USAHA.length
                : DIREKTORI_USAHA.filter((u) => u.kategori === tab).length;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKategoriAktif(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all flex items-center gap-2 ${
                  active
                    ? "bg-[#1f4531] text-[#f8f7f2]"
                    : "bg-[#efece3] text-[#4c5950] hover:bg-[#e4dec9] hover:text-[#19221c]"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    active
                      ? "bg-[#f8f7f2]/15 text-[#f8f7f2]"
                      : "bg-[#f8f7f2] text-[#4c5950]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {visibleItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((usaha, idx) => (
                <motion.article
                  key={usaha.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group rounded-2xl overflow-hidden bg-[#efece3]/55 border border-[#dfd9c8] hover:border-[#6e9478] transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#e4dec9]">
                    <img
                      src={usaha.foto}
                      alt={usaha.nama}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#173425]/90 text-[#f8f7f2] text-[11px] font-medium">
                        <Tag className="w-3 h-3" />
                        {usaha.kategori}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block text-[11px] font-medium px-2 py-0.5 rounded bg-[#e4dec9] text-[#7a5c3e] mb-2">
                        {usaha.statusVerifikasi}
                      </span>
                      <h3 className="text-lg font-bold text-[#19221c] mb-2">
                        {usaha.nama}
                      </h3>
                      <p className="text-sm text-[#4c5950] leading-relaxed">
                        {usaha.deskripsi}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#dfd9c8] flex items-center gap-2 text-xs text-[#4c5950]">
                      <Phone className="w-3.5 h-3.5 text-[#1f4531] shrink-0" />
                      <span>{usaha.kontak ?? usaha.catatanKontak}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {kategoriAktif === "Semua" && DIREKTORI_USAHA.length > 6 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setTampilkanSemua((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1f4531]/30 text-[#1f4531] font-semibold text-sm hover:bg-[#efece3] transition-colors"
                >
                  <span>
                    {tampilkanSemua
                      ? "Tampilkan 6 Usaha Awal"
                      : `Lihat Seluruh Daftar Awal (${DIREKTORI_USAHA.length} Usaha)`}
                  </span>
                  {tampilkanSemua ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#c9c1ad] bg-[#efece3]/45 p-10 text-center">
            <ShoppingBag className="w-8 h-8 text-[#7a5c3e] mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#19221c] mb-1">
              Kategori {kategoriAktif} Belum Terisi Data Terverifikasi
            </h3>
            <p className="text-sm text-[#4c5950] max-w-lg mx-auto">
              Belum ada listing terverifikasi untuk kategori{" "}
              <strong>{kategoriAktif}</strong>. Pemilik usaha atau pengelola profil
              desa dapat menambahkan data terverifikasi secara langsung melalui file
              data statis desa.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
