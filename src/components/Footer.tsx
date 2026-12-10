import { Mail, MapPin, Phone, Sprout } from "lucide-react";
import { IDENTITAS_DESA } from "@/data/desa";

export default function Footer() {
  const tahun = new Date().getFullYear();

  return (
    <footer className="bg-[#0f2218] text-[#e4dec9] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#f8f7f2]/12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-lg bg-[#1f4531] text-[#f8f7f2] flex items-center justify-center">
                <Sprout className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-[#f8f7f2]">
                  {IDENTITAS_DESA.nama}
                </h2>
                <p className="text-xs text-[#cad8cb]">
                  {IDENTITAS_DESA.kecamatan}, {IDENTITAS_DESA.kabupaten}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#e4dec9]/80 leading-relaxed max-w-md">
              Portal informasi resmi profil Desa Sumbergandu, Kecamatan
              Pilangkenceng, Kabupaten Madiun, Provinsi Jawa Timur. Menyajikan
              potensi pertanian, pasar desa, direktori usaha warga, serta
              gambaran pemerintahan dan kehidupan masyarakat.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8db596] mb-4">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2.5 text-sm">
              {IDENTITAS_DESA.navigasi.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#e4dec9]/85 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8db596] mb-4">
              Informasi Wilayah & Kontak
            </h3>
            <ul className="space-y-3 text-sm text-[#e4dec9]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8db596] shrink-0 mt-0.5" />
                <span>{IDENTITAS_DESA.alamatLengkap}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#8db596] shrink-0 mt-0.5" />
                <span>{IDENTITAS_DESA.kontak.telepon}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#8db596] shrink-0 mt-0.5" />
                <span>{IDENTITAS_DESA.kontak.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#cad8cb]/75">
          <p>
            &copy; {tahun} Pemerintah {IDENTITAS_DESA.nama}, Kecamatan{" "}
            Pilangkenceng, Kabupaten Madiun.
          </p>
          <p>Kode Wilayah: {IDENTITAS_DESA.kodeWilayah}</p>
        </div>
      </div>
    </footer>
  );
}
