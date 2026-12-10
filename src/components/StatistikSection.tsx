"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Database, Info } from "lucide-react";
import { STATISTIK_INFO, StatistikItem } from "@/data/desa";

function AnimatedCounter({
  target,
  decimals = 0,
  satuan,
}: {
  target: number;
  decimals?: number;
  satuan?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const durationMs = 1100;
    const startTime = performance.now();

    let rafId = 0;
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  const formatted = display.toLocaleString("id-ID", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {satuan ? (
        <span className="text-xl sm:text-2xl font-medium text-[#4c5950] ml-1.5">
          {satuan}
        </span>
      ) : null}
    </span>
  );
}

function StatCell({ item, index }: { item: StatistikItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="py-7 sm:px-6 border-b border-[#d5cebc] sm:border-r sm:nth-[2n]:border-r-0 lg:nth-[2n]:border-r lg:nth-[4n]:border-r-0 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4c5950]">
            {item.label}
          </span>
          {!item.terverifikasi && (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded bg-[#e4dec9] text-[#7a5c3e]">
              <Info className="w-3 h-3" />
              Placeholder
            </span>
          )}
        </div>

        {item.nilai !== null ? (
          <p className="text-3xl sm:text-4xl font-bold text-[#173425] tracking-tight">
            <AnimatedCounter
              target={item.nilai}
              decimals={item.desimal ?? 0}
              satuan={item.satuan}
            />
          </p>
        ) : (
          <p className="text-xl sm:text-2xl font-semibold text-[#7a5c3e] tracking-tight">
            {item.placeholder}
          </p>
        )}
      </div>

      <p className="text-xs text-[#4c5950] mt-3 leading-relaxed">
        {item.keterangan}
      </p>
    </motion.div>
  );
}

export default function StatistikSection() {
  return (
    <section
      id="statistik"
      className="py-20 sm:py-24 bg-[#efece3] border-y border-[#dfd9c8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#d5cebc]"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2b5b41] mb-2">
              Statistik & Informasi Desa
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#19221c] tracking-tight">
              Ringkasan Data Wilayah Sumbergandu
            </h2>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-[#4c5950] max-w-md bg-[#f8f7f2] px-4 py-3 rounded-xl border border-[#dfd9c8]">
            <Database className="w-4 h-4 text-[#1f4531] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[#19221c]">
                Tahun Data: {STATISTIK_INFO.tahunData}
              </p>
              <p className="mt-0.5">Sumber: {STATISTIK_INFO.sumberInformasi}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-x border-[#d5cebc]/0">
          {STATISTIK_INFO.items.map((item, idx) => (
            <StatCell key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
