export interface KbliItem {
  no: number;
  code: string;
  title: string;
  pillar: "otomotif" | "pangan" | "it" | "konstruksi" | "alkes";
  risk: "Rendah" | "Menengah Rendah" | "Menengah Tinggi" | "Tinggi";
  status: string;
  location: string;
}

export interface BusinessPillar {
  id: "otomotif" | "pangan" | "it" | "konstruksi" | "alkes";
  title: string;
  shortTitle: string;
  kbliRange: string;
  description: string;
  highlights: string[];
  badge: string;
}

export const COMPANY_INFO = {
  name: "CV NIA JAYA ABADI",
  shortName: "Nia Jaya Abadi",
  tagline: "Mitra Resmi Pengadaan Suku Cadang Mobil, Reparasi & E-Katalog LKPP",
  nib: "0702240091428",
  nibIssuedDate: "7 Februari 2024",
  investmentStatus: "PMDN (Penanaman Modal Dalam Negeri)",
  scale: "Usaha Mikro — Terverifikasi OSS",
  address:
    "Jl. Poros Pallangga No. 27, Desa/Kel. Mangalli, Kec. Pallangga, Kab. Gowa, Provinsi Sulawesi Selatan 92161",
  shortAddress: "Jl. Poros Pallangga No. 27, Mangalli, Pallangga, Kab. Gowa",
  phone: "085240703030",
  phoneDisplay: "0852-4070-3030",
  whatsappNumber: "6285240703030",
  email: "niajaya875@gmail.com",
  workHours: "Senin – Sabtu, 08.00 – 17.00 WITA",
  mapQuery: "Jl.+Poros+Pallangga+No.+27+Mangalli+Pallangga+Gowa+Sulawesi+Selatan",
  inaprocUrl: "https://katalog.inaproc.id/nia-jaya-abadi",
  inaprocLabel: "E-Katalog INAPROC",
  spseUrl: "https://pengadaan.inaproc.id/spse",
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const BUSINESS_PILLARS: BusinessPillar[] = [
  {
    id: "otomotif",
    title: "Suku Cadang, Aksesori & Reparasi Mobil",
    shortTitle: "Otomotif & Bengkel",
    kbliRange: "KBLI 45301 & 45201",
    badge: "Layanan Utama • Sertifikat Standar Terbit",
    description:
      "Penyediaan suku cadang asli & OEM untuk kendaraan dinas, truk operasional (Isuzu Elf NKR 71, Hino Dutro, Toyota Dyna, Hilux, Canter), pelumas, aki, ban, serta jasa reparasi dan perawatan berkala armada.",
    highlights: [
      "Sistem Rem, Kopling & Transmisi",
      "Kaki-Kaki, Per, Tie Rod & King Pin",
      "Filter Oli/Solar/Udara & Pelumas",
      "Aki, Dinamo Starter & Kelistrikan 12V/24V",
      "Jasa Reparasi & Perawatan Armada Dinas",
    ],
  },
  {
    id: "pangan",
    title: "Perdagangan Pangan, Pertanian & Agrokimia",
    shortTitle: "Pangan & Agrokimia",
    kbliRange: "KBLI 46201 – 46652 (13 KBLI)",
    badge: "NIB Terbit • Siap Pengadaan",
    description:
      "Perdagangan besar hasil pertanian, beras, palawija, bahan pangan, bahan kimia, serta pupuk dan produk agrokimia untuk kebutuhan instansi, program ketahanan pangan, dan mitra distribusi.",
    highlights: [
      "Beras, Padi & Palawija",
      "Pupuk & Produk Agrokimia",
      "Bahan & Barang Kimia Industri",
      "Hasil Pertanian, Sayuran & Minyak Nabati",
    ],
  },
  {
    id: "it",
    title: "Teknologi Informasi, Software & Hosting",
    shortTitle: "IT & Software",
    kbliRange: "KBLI 58200, 62019, 63112",
    badge: "NIB Terbit",
    description:
      "Pengembangan perangkat lunak, sistem informasi instansi, aplikasi manajemen armada/inventori, pemrograman komputer, serta layanan hosting & infrastruktur digital.",
    highlights: [
      "Penerbitan Piranti Lunak (Software)",
      "Pemrograman & Sistem Informasi Instansi",
      "Aktivitas Hosting & Pengelolaan Server",
    ],
  },
  {
    id: "konstruksi",
    title: "Konstruksi Gedung & Bangunan Sipil",
    shortTitle: "Konstruksi & Sipil",
    kbliRange: "KBLI 41011 – 42102 (11 KBLI)",
    badge: "NIB Terbit",
    description:
      "Cakupan usaha konstruksi gedung perkantoran, pendidikan, kesehatan, industri, hunian, prapabrikasi, hingga infrastruktur sipil jalan dan jembatan.",
    highlights: [
      "Konstruksi Gedung Perkantoran & Pendidikan",
      "Konstruksi Gedung Kesehatan & Industri",
      "Konstruksi Jalan, Jembatan & Bangunan Sipil",
    ],
  },
  {
    id: "alkes",
    title: "Alat Laboratorium, Farmasi & Kedokteran",
    shortTitle: "Alkes & Lab",
    kbliRange: "KBLI 46691",
    badge: "NIB Terbit",
    description:
      "Perdagangan besar peralatan laboratorium, perlengkapan farmasi, dan alat kedokteran untuk mendukung fasilitas pelayanan kesehatan dan instansi terkait.",
    highlights: [
      "Alat Laboratorium Pengujian",
      "Perlengkapan Farmasi",
      "Alat Kedokteran untuk Manusia",
    ],
  },
];

export const KBLI_LIST: KbliItem[] = [
  { no: 1, code: "45301", title: "Perdagangan Besar Suku Cadang dan Aksesori Mobil", pillar: "otomotif", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 2, code: "45201", title: "Reparasi Mobil", pillar: "otomotif", risk: "Menengah Rendah", status: "NIB & Sertifikat Standar Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 3, code: "46201", title: "Perdagangan Besar Padi dan Palawija", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Baso Dg. Ngawing, Kab. Gowa" },
  { no: 4, code: "46202", title: "Perdagangan Besar Buah yang Mengandung Minyak", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 5, code: "46203", title: "Perdagangan Besar Bunga dan Tanaman Hias", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 6, code: "46209", title: "Perdagangan Besar Hasil Pertanian dan Hewan Hidup Lainnya", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 7, code: "46311", title: "Perdagangan Besar Beras", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 8, code: "46312", title: "Perdagangan Besar Buah-buahan", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 9, code: "46313", title: "Perdagangan Besar Sayuran", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 10, code: "46314", title: "Perdagangan Besar Kopi, Teh dan Kakao", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 11, code: "46315", title: "Perdagangan Besar Minyak dan Lemak Nabati", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 12, code: "46319", title: "Perdagangan Besar Bahan Makanan dan Minuman Hasil Pertanian Lainnya", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 13, code: "46331", title: "Perdagangan Besar Gula, Coklat dan Kembang Gula", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 14, code: "46651", title: "Perdagangan Besar Bahan dan Barang Kimia", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 15, code: "46652", title: "Perdagangan Besar Pupuk dan Produk Agrokimia", pillar: "pangan", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 16, code: "58200", title: "Penerbitan Piranti Lunak (Software)", pillar: "it", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 17, code: "62019", title: "Aktivitas Pemrograman Komputer Lainnya", pillar: "it", risk: "Rendah", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 18, code: "63112", title: "Aktivitas Hosting dan Ybdi", pillar: "it", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 19, code: "41011", title: "Konstruksi Gedung Hunian", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Tetebatu, Pallangga, Kab. Gowa" },
  { no: 20, code: "41012", title: "Konstruksi Gedung Perkantoran", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 21, code: "41013", title: "Konstruksi Gedung Industri", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 22, code: "41015", title: "Konstruksi Gedung Kesehatan", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 23, code: "41016", title: "Konstruksi Gedung Pendidikan", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 24, code: "41017", title: "Konstruksi Gedung Penginapan", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 25, code: "41018", title: "Konstruksi Gedung Tempat Hiburan dan Olahraga", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 26, code: "41019", title: "Konstruksi Gedung Lainnya", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 27, code: "41020", title: "Jasa Pekerjaan Konstruksi Prapabrikasi Bangunan Gedung", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 28, code: "42101", title: "Konstruksi Bangunan Sipil Jalan", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 29, code: "42102", title: "Konstruksi Bangunan Sipil Jembatan, Jalan Layang, Fly Over, dan Underpass", pillar: "konstruksi", risk: "Menengah Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
  { no: 30, code: "46691", title: "Perdagangan Besar Alat Laboratorium, Alat Farmasi dan Alat Kedokteran untuk Manusia", pillar: "alkes", risk: "Tinggi", status: "NIB Terbit", location: "Jl. Poros Pallangga, Mangalli, Kab. Gowa" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Dinas Lingkungan Hidup Kab. Gowa",
    role: "Instansi Pemerintah Daerah",
    location: "Kabupaten Gowa, Sulsel",
    rating: 5,
    quote:
      "Pengadaan suku cadang truk operasional dan armada kebersihan melalui CV Nia Jaya Abadi selalu tepat spesifikasi, respon cepat, serta kelengkapan dokumen SPJ dan E-Katalog sangat tertib.",
  },
  {
    id: 2,
    name: "Dinas Pekerjaan Umum (PU)",
    role: "Instansi Pemerintah Daerah",
    location: "Kabupaten Gowa, Sulsel",
    rating: 5,
    quote:
      "Dukungan suku cadang kendaraan operasional, truk dump, hingga komponen alat berat dan pelumas dari CV Nia Jaya Abadi sangat andal. Proses pengadaan transparan dan sesuai regulasi E-Katalog.",
  },
  {
    id: 3,
    name: "Pengelola Armada Truk & Dump",
    role: "Mitra Transportasi & Logistik",
    location: "Makassar & Gowa",
    rating: 5,
    quote:
      "Ketersediaan sparepart Isuzu NKR 71, Hino Dutro, dan Toyota Dyna sangat lengkap — mulai dari bak rem, kopling, king pin, hingga pelumas. Kualitas terjamin dan harga kompetitif.",
  },
  {
    id: 4,
    name: "Bengkel Mitra & Servis Armada",
    role: "Bengkel Komersial",
    location: "Sulawesi Selatan",
    rating: 5,
    quote:
      "Pengiriman cepat dan tim teknisnya paham betul kecocokan part kendaraan niaga. Sangat membantu saat armada dinas butuh perbaikan segera tanpa menunggu lama.",
  },
  {
    id: 5,
    name: "Bagian Umum & Perlengkapan OPD",
    role: "Pengadaan Barang & Jasa",
    location: "Kabupaten Gowa",
    rating: 5,
    quote:
      "Proses konsultasi spesifikasi hingga serah terima barang berjalan transparan sesuai regulasi LKPP. Legalitas NIB dan administrasi perusahaan lengkap dan mudah diverifikasi.",
  },
];

export const PROJECTS = [
  {
    id: "proj-1",
    client: "Dinas Lingkungan Hidup Kab. Gowa",
    title: "PENGADAAN SUKU CADANG ARMADA TRUK KEBERSIHAN PERIODE 2025–2026",
    category: "Pengadaan E-Katalog / Instansi",
    year: "2025–2026",
    value: "Multi-Periode (Tahap 1–7)",
    image: "/products/bak-rem-depan-nkr71.jpg",
    summary:
      "Suplai rutin suku cadang sistem rem, kopling, filter, pelumas, aki, ban, dan kaki-kaki untuk armada Isuzu Elf NKR 71 dan Hino Dutro.",
  },
  {
    id: "proj-2",
    client: "Dinas Pekerjaan Umum (PU)",
    title: "PENGADAAN SUKU CADANG ALAT BERAT & ARMADA OPERASIONAL PU",
    category: "Pengadaan E-Katalog / Instansi",
    year: "2025–2026",
    value: "Suku Cadang, Undercarriage & Pelumas",
    image: "/products/roller-komatsu-pc78.jpg",
    summary:
      "Penyediaan suku cadang alat berat (roller Komatsu PC78), grease/gomok 15kg, pompa gomok, pelumas industri, serta komponen truk operasional lapangan untuk mendukung kegiatan Dinas Pekerjaan Umum.",
  },
  {
    id: "proj-3",
    client: "Pemerintah Daerah Kab. Gowa",
    title: "PERAWATAN & REPARASI KENDARAAN OPERASIONAL DINAS",
    category: "Reparasi Mobil (KBLI 45201)",
    year: "2025–2026",
    value: "Kontrak Pemeliharaan Berkala",
    image: "/products/saringan-oli-isuzu.jpeg",
    summary:
      "Layanan servis berkala, penggantian oli mesin & gardan, overhaul sistem rem dan suspensi kendaraan dinas roda 4 dan roda 6.",
  },
  {
    id: "proj-4",
    client: "Mitra Distribusi Sulawesi Selatan",
    title: "PENGADAAN BAN, AKI & KELISTRIKAN ARMADA NIAGA",
    category: "Suku Cadang & Aksesori (KBLI 45301)",
    year: "2026",
    value: "Suplai Terjadwal",
    image: "/products/ban-dunlop-r15.jpg",
    summary:
      "Pengadaan ban Dunlop, aki Yuasa N70/NS40, lampu Osram 24V, dan dinamo starter untuk kendaraan operasional lapangan.",
  },
];
