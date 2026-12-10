/**
 * DATA STATIS PROFIL DESA SUMBERGANDU
 * Kecamatan Pilangkenceng, Kabupaten Madiun, Provinsi Jawa Timur
 *
 * Seluruh informasi pada landing page bersumber dari file ini sehingga
 * mudah diperbarui tanpa memerlukan backend atau database.
 *
 * Catatan integritas data:
 * - Jangan mengganti placeholder dengan angka/nama fiktif.
 * - Perbarui field bertanda "Menunggu Verifikasi" atau null setelah
 *   dokumen resmi desa/BPS dan persetujuan pemilik usaha tersedia.
 */

export type KategoriUsaha = "UMKM" | "Kuliner" | "Toko" | "Usaha Jasa";

export interface StatistikItem {
  id: string;
  label: string;
  /** Nilai numerik untuk animasi counter; isi null jika data resmi belum tersedia */
  nilai: number | null;
  desimal?: number;
  satuan?: string;
  placeholder: string;
  keterangan: string;
  terverifikasi: boolean;
}

export interface KomoditasItem {
  id: string;
  nama: string;
  peran: string;
  deskripsi: string;
  ikon: "wheat" | "sprout" | "leaf" | "sun" | "droplets";
}

export interface PotensiItem {
  id: string;
  judul: string;
  ringkasan: string;
  foto: string;
  alt: string;
  ikon: "sprout" | "store" | "tractor" | "heart-handshake";
}

export interface UsahaLokalItem {
  id: string;
  nama: string;
  kategori: KategoriUsaha;
  deskripsi: string;
  foto: string;
  statusVerifikasi: "Terverifikasi" | "Data Awal — Perlu Verifikasi";
  kontak: string | null;
  catatanKontak: string;
}

export interface PerangkatDesaItem {
  jabatan: string;
  tingkat: "Pimpinan" | "Sekretariat" | "Pelaksana Teknis" | "Kewilayahan";
  nama: string;
  terverifikasi: boolean;
}

export interface SosialBudayaItem {
  id: string;
  judul: string;
  kategori: string;
  cerita: string;
  foto: string;
  alt: string;
}

export interface GaleriItem {
  id: string;
  judul: string;
  kategori: "Pertanian" | "Kemasyarakatan" | "Pemerintahan" | "Ekonomi & UMKM" | "Lingkungan Desa";
  deskripsi: string;
  foto: string;
  alt: string;
  rasio: "landscape" | "portrait" | "square";
}

export const IDENTITAS_DESA = {
  nama: "Desa Sumbergandu",
  labelResmi: "PEMERINTAH DESA SUMBERGANDU",
  kecamatan: "Kecamatan Pilangkenceng",
  kabupaten: "Kabupaten Madiun",
  provinsi: "Jawa Timur",
  kodePos: "63154",
  kodeWilayah: "35.19.13.2007",
  luasWilayah: "Sekitar 2,14 km²",
  sumberLuas: "Data BPS 2023",
  koordinat: {
    lat: -7.5028,
    lng: 111.6611,
  },
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=-7.5028,111.6611",
  alamatLengkap:
    "Desa Sumbergandu, Kecamatan Pilangkenceng, Kabupaten Madiun, Provinsi Jawa Timur 63154",
  kontak: {
    telepon: "Belum tersedia (Menunggu konfirmasi kontak resmi desa)",
    email: "Belum tersedia (Menunggu konfirmasi email resmi desa)",
    jamLayanan: "Menunggu konfirmasi jadwal resmi Kantor Desa",
  },
  navigasi: [
    { label: "Beranda", href: "#beranda" },
    { label: "Profil Desa", href: "#profil-desa" },
    { label: "Potensi Desa", href: "#potensi-desa" },
    { label: "UMKM", href: "#umkm" },
    { label: "Galeri", href: "#galeri" },
    { label: "Kontak", href: "#kontak" },
  ],
};

export const HERO_DATA = {
  eyebrow: "PEMERINTAH DESA SUMBERGANDU",
  headline: "Mengenal Lebih Dekat Desa Sumbergandu",
  deskripsi:
    "Desa agraris di Kecamatan Pilangkenceng, Kabupaten Madiun, Jawa Timur yang menjunjung tinggi kebersamaan, budaya gotong royong, serta potensi pertanian dan ekonomi masyarakat.",
  foto: "/images/hero-sawah.jpg",
  alt: "Hamparan persawahan hijau Desa Sumbergandu di Kecamatan Pilangkenceng, Kabupaten Madiun pada pagi hari",
};

export const PROFIL_DESA = {
  judul: "Tentang Desa Sumbergandu",
  subjudul: "Identitas Wilayah & Kehidupan Masyarakat",
  foto: "/images/about-desa.jpg",
  alt: "Suasana lingkungan permukiman warga yang asri di Desa Sumbergandu, Kabupaten Madiun",
  paragraf: [
    "Desa Sumbergandu merupakan salah satu desa di wilayah Kecamatan Pilangkenceng, Kabupaten Madiun, Provinsi Jawa Timur dengan luas wilayah sekitar 2,14 km² berdasarkan data Badan Pusat Statistik (BPS) tahun 2023.",
    "Bentang alam Desa Sumbergandu didominasi hamparan lahan pertanian produktif yang berdampingan erat dengan kawasan permukiman warga. Keterhubungan ini membentuk ritme kehidupan desa yang tenang, guyub, dan bertumpu pada solidaritas sosial antarwarga.",
    "Catatan sejarah serta arsip resmi perkembangan desa dari masa ke masa disiapkan untuk terus dilengkapi secara akurat berdasarkan dokumen resmi Pemerintah Desa Sumbergandu.",
  ],
  faktaWilayah: [
    { label: "Nama Desa", nilai: "Desa Sumbergandu" },
    { label: "Kecamatan", nilai: "Pilangkenceng" },
    { label: "Kabupaten / Provinsi", nilai: "Madiun, Jawa Timur" },
    { label: "Luas Wilayah", nilai: "± 2,14 km² (BPS 2023)" },
    { label: "Kode Wilayah / Pos", nilai: "35.19.13.2007 / 63154" },
    { label: "Karakter Wilayah", nilai: "Pertanian & Permukiman" },
  ],
};

export const STATISTIK_INFO = {
  tahunData: "Data BPS 2023 & Pemutakhiran Berjalan",
  sumberInformasi:
    "Badan Pusat Statistik (BPS) Kabupaten Madiun & Arsip Pemerintah Desa Sumbergandu",
  items: [
    {
      id: "luas-wilayah",
      label: "Luas Wilayah",
      nilai: 2.14,
      desimal: 2,
      satuan: "km²",
      placeholder: "2,14 km²",
      keterangan: "Data BPS Tahun 2023",
      terverifikasi: true,
    },
    {
      id: "jumlah-penduduk",
      label: "Jumlah Penduduk",
      nilai: null,
      satuan: "jiwa",
      placeholder: "Menunggu Verifikasi",
      keterangan: "Mengacu rekap resmi terbaru desa / BPS",
      terverifikasi: false,
    },
    {
      id: "komposisi-gender",
      label: "Laki-laki & Perempuan",
      nilai: null,
      placeholder: "Menunggu Verifikasi",
      keterangan: "Rasio gender menunggu pemutakhiran data",
      terverifikasi: false,
    },
    {
      id: "kepala-keluarga",
      label: "Jumlah Kepala Keluarga",
      nilai: null,
      satuan: "KK",
      placeholder: "Menunggu Verifikasi",
      keterangan: "Rekapitulasi administrasi kependudukan desa",
      terverifikasi: false,
    },
    {
      id: "jumlah-dusun",
      label: "Dusun / Lingkungan",
      nilai: null,
      placeholder: "Menunggu Verifikasi",
      keterangan: "Pembagian wilayah dusun resmi desa",
      terverifikasi: false,
    },
    {
      id: "jumlah-umkm",
      label: "Usaha Lokal Terdata",
      nilai: 8,
      desimal: 0,
      satuan: "usaha",
      placeholder: "8 usaha",
      keterangan: "Data awal lapangan (dalam proses verifikasi)",
      terverifikasi: true,
    },
    {
      id: "fasilitas-pendidikan",
      label: "Fasilitas Pendidikan",
      nilai: null,
      placeholder: "Menunggu Rekap Resmi",
      keterangan: "Tercatat TK & SDN Sumbergandu; jumlah total menunggu verifikasi",
      terverifikasi: false,
    },
    {
      id: "fasilitas-ibadah",
      label: "Fasilitas Ibadah",
      nilai: null,
      placeholder: "Menunggu Verifikasi",
      keterangan: "Masjid, mushola, dan sarana ibadah warga",
      terverifikasi: false,
    },
  ] satisfies StatistikItem[],
};

export const PERTANIAN_UNGGULAN = {
  judul: "Potensi Pertanian Sumbergandu",
  subjudul: "Penopang Ketahanan Pangan & Perekonomian Desa",
  narasi:
    "Sektor pertanian merupakan tulang punggung kehidupan ekonomi di Desa Sumbergandu. Para petani tidak hanya mengelola lahan persawahan secara turun-temurun untuk menjaga ketersediaan pangan lokal, tetapi juga memelihara tradisi kerja bersama dalam pengaturan irigasi, musim tanam serentak, hingga masa panen.",
  fotoUtama: "/images/pertanian-petani.jpg",
  altUtama: "Petani Desa Sumbergandu bergotong royong merawat tanaman padi di lahan sawah",
  fotoSekunder: "/images/pertanian-panen.jpg",
  altSekunder: "Hasil panen padi, jagung, kedelai, dan kacang tanah petani Jawa Timur",
  tahapanAktivitas: [
    {
      judul: "Pengolahan & Penanaman",
      deskripsi:
        "Persiapan lahan sawah mengikuti pola musim tanam dan ketersediaan irigasi desa.",
    },
    {
      judul: "Gotong Royong Pertanian",
      deskripsi:
        "Kolaborasi antarpetani dalam pemeliharaan saluran air, pemupukan, dan pengendalian hama.",
    },
    {
      judul: "Panen & Ketahanan Pangan",
      deskripsi:
        "Hasil bumi diserap untuk kebutuhan rumah tangga warga sekaligus menggerakkan perdagangan desa.",
    },
  ],
  komoditas: [
    {
      id: "padi",
      nama: "Padi",
      peran: "Komoditas Pangan Utama",
      deskripsi:
        "Menjadi tanaman pokok pada hamparan sawah Desa Sumbergandu sebagai penopang utama ketersediaan beras warga.",
      ikon: "wheat",
    },
    {
      id: "jagung",
      nama: "Jagung",
      peran: "Komoditas Palawija",
      deskripsi:
        "Dibudidayakan pada masa pergiliran tanam untuk menjaga produktivitas lahan dan pendapatan petani.",
      ikon: "sun",
    },
    {
      id: "kedelai",
      nama: "Kedelai",
      peran: "Sumber Protein Nabati",
      deskripsi:
        "Berperan penting dalam rotasi tanaman sawah sekaligus menyokong bahan baku olahan pangan lokal.",
      ikon: "sprout",
    },
    {
      id: "kacang-hijau",
      nama: "Kacang Hijau",
      peran: "Palawija Musiman",
      deskripsi:
        "Tanaman tahan musim kering yang memanfaatkan kelembapan tanah pascapanen padi secara efisien.",
      ikon: "leaf",
    },
    {
      id: "kacang-tanah",
      nama: "Kacang Tanah",
      peran: "Komoditas Bernilai Ekonomi",
      deskripsi:
        "Memberikan variasi hasil panen petani untuk kebutuhan pasar tradisional dan usaha olahan rumah tangga.",
      ikon: "droplets",
    },
  ] satisfies KomoditasItem[],
};

export const POTENSI_DESA: PotensiItem[] = [
  {
    id: "pertanian-pangan",
    judul: "Pertanian & Pangan Lokal",
    ringkasan:
      "Lahan sawah produktif dengan komoditas padi dan aneka palawija sebagai penggerak utama ekonomi agraris.",
    foto: "/images/pertanian-petani.jpg",
    alt: "Aktivitas petani mengelola lahan pertanian di Desa Sumbergandu",
    ikon: "sprout",
  },
  {
    id: "perdagangan-pasar",
    judul: "Perdagangan & Pasar Desa",
    ringkasan:
      "Kehadiran Pasar Desa Sumbergandu mempertemukan hasil tani, pedagang lokal, dan kebutuhan harian masyarakat.",
    foto: "/images/pasar-desa.jpg",
    alt: "Aktivitas jual beli di Pasar Desa Sumbergandu",
    ikon: "store",
  },
  {
    id: "peternakan-palawija",
    judul: "Peternakan & Usaha Tani",
    ringkasan:
      "Usaha peternakan warga skala rumah tangga yang berjalan selaras dengan ketersediaan pakan dari hasil pertanian.",
    foto: "/images/pertanian-panen.jpg",
    alt: "Hasil panen pertanian pendukung usaha tani dan peternakan desa",
    ikon: "tractor",
  },
  {
    id: "umkm-kreatif",
    judul: "Kuliner & Usaha Masyarakat",
    ringkasan:
      "Ragam warung kuliner, olahan pangan rumahan, dan jasa warga yang tumbuh di sepanjang jalur aktivitas desa.",
    foto: "/images/umkm-kuliner.jpg",
    alt: "Produk kuliner dan olahan usaha warga Desa Sumbergandu",
    ikon: "heart-handshake",
  },
];

export const PASAR_DESA = {
  label: "EKONOMI KERAKYATAN",
  headline: "Pasar Desa, Pusat Aktivitas Ekonomi Masyarakat",
  deskripsi: [
    "Pasar Desa Sumbergandu menjadi titik temu ekonomi yang vital bagi masyarakat sekitar Kecamatan Pilangkenceng. Sejak pagi hari, para pedagang, petani, dan warga berkumpul untuk memperjualbelikan hasil pertanian segar, bahan pangan pokok, serta beragam kebutuhan rumah tangga.",
    "Lebih dari sekadar tempat transaksi, pasar desa menjaga perputaran ekonomi lokal tetap hidup di dalam desa, membuka peluang usaha bagi pedagang kecil, serta memperkuat interaksi sosial warga setiap harinya.",
  ],
  foto: "/images/pasar-desa.jpg",
  alt: "Suasana aktivitas jual beli pedagang dan warga di Pasar Desa Sumbergandu",
  poinPeran: [
    "Menyalurkan hasil panen dan pangan lokal langsung ke konsumen sekitar",
    "Menjadi ruang usaha bagi pedagang harian, penjual sayur, dan jajanan tradisional",
    "Memenuhi kebutuhan pokok harian masyarakat Desa Sumbergandu dan sekitarnya",
  ],
};

export const DIREKTORI_USAHA: UsahaLokalItem[] = [
  {
    id: "warung-ijo-mbak-alif",
    nama: "Warung Ijo Mbak Alif",
    kategori: "Kuliner",
    deskripsi:
      "Usaha kuliner lokal yang tercatat dalam identifikasi awal direktori desa. Detail menu dan jam buka menunggu konfirmasi pemilik.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "wontonesia-friends",
    nama: "Wontonesia & Friends Sumbergandu",
    kategori: "Kuliner",
    deskripsi:
      "Usaha kuliner yang berlokasi di wilayah Sumbergandu. Informasi varian sajian dan alamat detail menunggu verifikasi lanjutan.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "warung-sate-gule",
    nama: "Warung Sate Gule Kambing Muda",
    kategori: "Kuliner",
    deskripsi:
      "Kuliner olahan daging kambing khas warung tradisional Jawa Timur di area Sumbergandu. Menunggu verifikasi data lengkap pemilik.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "bakso-mie-ayam-pendowo",
    nama: "Bakso dan Mie Ayam Pendowo",
    kategori: "Kuliner",
    deskripsi:
      "Warung bakso dan mie ayam yang melayani masyarakat sekitar Sumbergandu. Informasi lokasi persis dan kontak menunggu verifikasi.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "r3-juice",
    nama: "R3 Juice",
    kategori: "Kuliner",
    deskripsi:
      "Usaha minuman jus buah segar di Desa Sumbergandu yang masuk dalam pendataan awal untuk keperluan verifikasi direktori lokal.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "jheniar-frozen-food",
    nama: "Jheniar Frozen Food & Snack",
    kategori: "UMKM",
    deskripsi:
      "Usaha penyediaan makanan beku dan camilan rumahan. Klasifikasi serta detail produk lengkap menunggu verifikasi pemilik usaha.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "nyoklat-klasik",
    nama: "Nyoklat Klasik Sumbergandu",
    kategori: "Kuliner",
    deskripsi:
      "Gerai minuman cokelat di lingkungan Sumbergandu yang tercatat dalam daftar identifikasi awal usaha lokal.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
  {
    id: "aneka-gorengan",
    nama: "Aneka Gorengan Sumber Gandu",
    kategori: "Kuliner",
    deskripsi:
      "Usaha jajanan gorengan hangat untuk konsumsi harian warga sekitar. Data operasional dan kontak menunggu persetujuan pemilik.",
    foto: "/images/umkm-kuliner.jpg",
    statusVerifikasi: "Data Awal — Perlu Verifikasi",
    kontak: null,
    catatanKontak: "Kontak ditampilkan setelah verifikasi & persetujuan pemilik",
  },
];

export const PEMERINTAHAN_DESA = {
  judul: "Pemerintahan & Pelayanan Masyarakat",
  subjudul: "Kantor Desa Sumbergandu sebagai Pusat Administrasi Warga",
  fotoKantor: "/images/kantor-desa.jpg",
  altKantor: "Kantor Desa Sumbergandu Kecamatan Pilangkenceng Kabupaten Madiun",
  sambutan: {
    judul: "Sambutan Kepala Desa",
    namaKepalaDesa: "[Menunggu Pengisian Data Resmi Kepala Desa]",
    jabatan: "Kepala Desa Sumbergandu",
    isi: "Ruang ini disiapkan khusus untuk memuat sambutan resmi Kepala Desa Sumbergandu kepada seluruh warga dan pengunjung portal desa. Konten sambutan dan identitas pimpinan desa akan ditampilkan setelah naskah dan data resmi diterbitkan oleh Pemerintah Desa Sumbergandu.",
    statusData: "Placeholder resmi — tidak menggunakan nama atau kutipan fiktif",
  },
  strukturOrganisasi: [
    {
      jabatan: "Kepala Desa",
      tingkat: "Pimpinan",
      nama: "Menunggu data resmi SK Pemerintah Desa",
      terverifikasi: false,
    },
    {
      jabatan: "Sekretaris Desa",
      tingkat: "Sekretariat",
      nama: "Menunggu data resmi SK Pemerintah Desa",
      terverifikasi: false,
    },
    {
      jabatan: "Kaur Tata Usaha & Umum",
      tingkat: "Sekretariat",
      nama: "Menunggu data resmi SK Pemerintah Desa",
      terverifikasi: false,
    },
    {
      jabatan: "Kaur Keuangan & Kaur Perencanaan",
      tingkat: "Sekretariat",
      nama: "Menunggu data resmi SK Pemerintah Desa",
      terverifikasi: false,
    },
    {
      jabatan: "Kasi Pemerintahan, Kesejahteraan & Pelayanan",
      tingkat: "Pelaksana Teknis",
      nama: "Menunggu data resmi SK Pemerintah Desa",
      terverifikasi: false,
    },
    {
      jabatan: "Kepala Dusun / Kewilayahan",
      tingkat: "Kewilayahan",
      nama: "Menunggu daftar dusun & pejabat resmi",
      terverifikasi: false,
    },
  ] satisfies PerangkatDesaItem[],
  layananMasyarakat: [
    {
      judul: "Administrasi Kependudukan",
      deskripsi:
        "Pengantar layanan Kartu Keluarga, KTP elektronik, surat pindah, dan pencatatan kependudukan warga.",
    },
    {
      judul: "Surat Keterangan & Domisili",
      deskripsi:
        "Pelayanan surat keterangan domisili, surat keterangan usaha (SKU), dan administrasi umum masyarakat.",
    },
    {
      judul: "Koordinasi Pembangunan Desa",
      deskripsi:
        "Penyelenggaraan musyawarah desa, penyampaian aspirasi warga, dan dokumentasi kegiatan pemerintahan.",
    },
  ],
  dokumentasiKegiatan: [
    {
      judul: "Pelayanan Publik di Balai Desa",
      keterangan: "Dokumentasi aktivitas layanan administrasi harian di Kantor Desa Sumbergandu.",
      foto: "/images/kantor-desa.jpg",
    },
    {
      judul: "Kerja Bakti & Musyawarah Lingkungan",
      keterangan: "Sinergi perangkat desa bersama warga dalam menjaga kebersihan dan fasilitas umum.",
      foto: "/images/sosial-gotong-royong.jpg",
    },
  ],
};

export const SOSIAL_BUDAYA: SosialBudayaItem[] = [
  {
    id: "gotong-royong",
    judul: "Gotong Royong Masyarakat",
    kategori: "Kebersamaan Warga",
    cerita:
      "Tradisi kerja bakti membersihkan lingkungan jalan desa, saluran air, dan fasilitas umum yang terus dijaga lintas generasi.",
    foto: "/images/sosial-gotong-royong.jpg",
    alt: "Warga Desa Sumbergandu melaksanakan kerja bakti gotong royong",
  },
  {
    id: "pertanian-bersama",
    judul: "Kegiatan Pertanian Bersama",
    kategori: "Agraris & Irigasi",
    cerita:
      "Kebersamaan petani saat pengolahan lahan, pengaturan aliran irigasi sawah, hingga panen raya di hamparan sawah desa.",
    foto: "/images/pertanian-petani.jpg",
    alt: "Aktivitas bersama para petani di persawahan Desa Sumbergandu",
  },
  {
    id: "kemasyarakatan",
    judul: "Kegiatan Kemasyarakatan",
    kategori: "Harmoni Lingkungan",
    cerita:
      "Pertemuan rutin warga, pemberdayaan keluarga, dan solidaritas sosial antar-RT/RW di lingkungan permukiman desa.",
    foto: "/images/about-desa.jpg",
    alt: "Lingkungan permukiman tempat berlangsungnya kegiatan kemasyarakatan Desa Sumbergandu",
  },
  {
    id: "keagamaan",
    judul: "Aktivitas Keagamaan",
    kategori: "Kehidupan Spiritual",
    cerita:
      "Pengajian rutin, kegiatan masjid dan mushola, serta tradisi doa bersama yang mempererat ikatan batin masyarakat.",
    foto: "/images/kantor-desa.jpg",
    alt: "Suasana lingkungan Desa Sumbergandu yang religius dan tertib",
  },
  {
    id: "pemuda",
    judul: "Kegiatan Pemuda Desa",
    kategori: "Karang Taruna & Generasi Muda",
    cerita:
      "Keterlibatan pemuda desa dalam kegiatan olahraga, kepanitiaan sosial, serta penguatan inisiatif ekonomi lokal.",
    foto: "/images/pasar-desa.jpg",
    alt: "Dinamika aktivitas warga dan generasi muda di pusat ekonomi Desa Sumbergandu",
  },
  {
    id: "hari-besar",
    judul: "Peringatan Hari Besar",
    kategori: "Budaya & Nasional",
    cerita:
      "Perayaan Hari Kemerdekaan RI, tradisi bersih desa, serta peringatan hari besar keagamaan yang melibatkan seluruh warga.",
    foto: "/images/pertanian-panen.jpg",
    alt: "Suasana rasa syukur hasil bumi dan perayaan masyarakat Desa Sumbergandu",
  },
];

export const GALERI_DESA: GaleriItem[] = [
  {
    id: "galeri-1",
    judul: "Hamparan Sawah Pagi Hari",
    kategori: "Pertanian",
    deskripsi: "Lanskap persawahan hijau yang menjadi identitas agraris Desa Sumbergandu.",
    foto: "/images/hero-sawah.jpg",
    alt: "Hamparan sawah Desa Sumbergandu di pagi hari",
    rasio: "landscape",
  },
  {
    id: "galeri-2",
    judul: "Gotong Royong Lingkungan",
    kategori: "Kemasyarakatan",
    deskripsi: "Warga bekerja sama merapikan jalan lingkungan dan tanaman tepi jalan.",
    foto: "/images/sosial-gotong-royong.jpg",
    alt: "Kerja bakti warga Desa Sumbergandu",
    rasio: "portrait",
  },
  {
    id: "galeri-3",
    judul: "Aktivitas Pasar Desa",
    kategori: "Ekonomi & UMKM",
    deskripsi: "Transaksi pagi antara pedagang lokal, petani, dan warga di Pasar Desa Sumbergandu.",
    foto: "/images/pasar-desa.jpg",
    alt: "Suasana Pasar Desa Sumbergandu",
    rasio: "square",
  },
  {
    id: "galeri-4",
    judul: "Petani di Lahan Padi",
    kategori: "Pertanian",
    deskripsi: "Para petani merawat tanaman padi untuk menjaga ketahanan pangan desa.",
    foto: "/images/pertanian-petani.jpg",
    alt: "Petani merawat padi di sawah Sumbergandu",
    rasio: "landscape",
  },
  {
    id: "galeri-5",
    judul: "Balai & Kantor Desa Sumbergandu",
    kategori: "Pemerintahan",
    deskripsi: "Pusat administrasi pemerintahan dan pelayanan masyarakat desa.",
    foto: "/images/kantor-desa.jpg",
    alt: "Kantor Desa Sumbergandu",
    rasio: "square",
  },
  {
    id: "galeri-6",
    judul: "Lingkungan Permukiman Asri",
    kategori: "Lingkungan Desa",
    deskripsi: "Jalan lingkungan permukiman warga yang tertata dan rindang pepohonan.",
    foto: "/images/about-desa.jpg",
    alt: "Permukiman asri Desa Sumbergandu",
    rasio: "portrait",
  },
  {
    id: "galeri-7",
    judul: "Panen Padi & Palawija",
    kategori: "Pertanian",
    deskripsi: "Ragam hasil panen padi, jagung, kedelai, dan kacang-kacangan dari lahan warga.",
    foto: "/images/pertanian-panen.jpg",
    alt: "Hasil panen pertanian Desa Sumbergandu",
    rasio: "landscape",
  },
  {
    id: "galeri-8",
    judul: "Sajian Kuliner Usaha Lokal",
    kategori: "Ekonomi & UMKM",
    deskripsi: "Ilustrasi ragam kuliner yang turut menggerakkan ekonomi warga sekitar.",
    foto: "/images/umkm-kuliner.jpg",
    alt: "Ragam kuliner lokal di Sumbergandu",
    rasio: "square",
  },
];

export const AJAKAN_DATA = {
  headline: "Bersama Membangun Desa, Bersama Memajukan Sumbergandu",
  deskripsi:
    "Kemajuan Desa Sumbergandu bertumpu pada partisipasi aktif seluruh warga—mulai dari menjaga ketahanan pangan, mendukung usaha lokal dan pasar desa, hingga melestarikan budaya gotong royong.",
  foto: "/images/hero-sawah.jpg",
};
