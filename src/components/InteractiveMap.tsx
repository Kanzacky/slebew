"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { IDENTITAS_DESA } from "@/data/desa";

export default function InteractiveMap() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapInstance: import("leaflet").Map | null = null;
    let isMounted = true;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (!isMounted || !containerRef.current) return;

      const { lat, lng } = IDENTITAS_DESA.koordinat;

      mapInstance = L.map(containerRef.current, {
        center: [lat, lng],
        zoom: 14,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(mapInstance);

      const customPin = L.divIcon({
        className: "sumbergandu-map-pin",
        html: `<div style="width:18px;height:18px;border-radius:9999px;background:#1f4531;border:3px solid #f8f7f2;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      L.marker([lat, lng], { icon: customPin })
        .addTo(mapInstance)
        .bindPopup(
          `<strong>${IDENTITAS_DESA.nama}</strong><br/>${IDENTITAS_DESA.kecamatan}, ${IDENTITAS_DESA.kabupaten}`
        )
        .openPopup();
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-[#d5cebc] z-0"
      aria-label="Peta interaktif lokasi Desa Sumbergandu, Kecamatan Pilangkenceng, Kabupaten Madiun"
    />
  );
}
