"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Store } from "lucide-react";
import { PASAR_DESA } from "@/data/desa";

export default function PasarDesaSection() {
  return (
    <section
      id="pasar-desa"
      className="py-20 sm:py-28 bg-[#173425] text-[#f8f7f2] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#8db596] mb-4">
              <Store className="w-4 h-4" />
              <span>{PASAR_DESA.label}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] mb-6 text-[#f8f7f2]">
              {PASAR_DESA.headline}
            </h2>

            <div className="space-y-4 text-[#e4dec9]/90 leading-relaxed mb-8">
              {PASAR_DESA.deskripsi.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <ul className="space-y-3 border-t border-[#f8f7f2]/15 pt-6">
              {PASAR_DESA.poinPeran.map((poin) => (
                <li key={poin} className="flex items-start gap-3 text-sm text-[#cad8cb]">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#8db596] shrink-0 mt-0.5" />
                  <span>{poin}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#0f2218] shadow-xl">
              <img
                src={PASAR_DESA.foto}
                alt={PASAR_DESA.alt}
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f2218]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#f8f7f2]">
                <span className="font-medium">Pasar Desa Sumbergandu</span>
                <span className="px-2.5 py-1 rounded bg-[#f8f7f2]/15 border border-[#f8f7f2]/20">
                  Kec. Pilangkenceng
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
