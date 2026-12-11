import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Store,
  Target,
  Truck,
  Wrench,
} from "lucide-react";
import { COMPANY_INFO, getWhatsAppUrl } from "@/data/company";

export default function TentangPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-blush-gradient py-16 border-b border-rose-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 bg-brand-blueSoft text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Tentang CV Nia Jaya Abadi</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#1A1D20] leading-tight">
              Mitra Pengadaan Suku Cadang Mobil &{" "}
              <span className="text-brand-red">Multi-Sektor Resmi</span> di
              Sulawesi Selatan
            </h1>
            <p className="text-[#555B65] text-base leading-relaxed">
              Berbasis di Kabupaten Gowa, <strong>CV Nia Jaya Abadi</strong>{" "}
              berkomitmen menyediakan suku cadang kendaraan berkualitas, jasa
              reparasi armada yang handal, serta solusi pengadaan barang dan
              jasa yang patuh regulasi E-Katalog LKPP.
            </p>
          </div>
        </div>
      </section>

      {/* Visi & Misi + Profil Legal */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#F8FAFC] rounded-3xl p-7 border border-slate-100 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-blue text-white flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </span>
                <h2 className="text-xl font-bold text-[#1A1D20]">Visi Kami</h2>
              </div>
              <p className="text-[14.5px] text-[#555B65] leading-relaxed">
                Menjadi perusahaan penyedia suku cadang otomotif, layanan
                reparasi kendaraan, dan mitra pengadaan E-Katalog LKPP yang
                paling terpercaya, responsif, dan transparan di Sulawesi Selatan
                dan Indonesia Timur.
              </p>
            </div>

            <div className="bg-[#F8FAFC] rounded-3xl p-7 border border-slate-100 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-red text-white flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </span>
                <h2 className="text-xl font-bold text-[#1A1D20]">Misi Kami</h2>
              </div>
              <ul className="space-y-3 text-[14.5px] text-[#555B65]">
                {[
                  "Menyediakan suku cadang original dan OEM berkualitas tinggi untuk kendaraan dinas, truk operasional, dan alat berat.",
                  "Menjamin ketepatan spesifikasi teknis dan kecepatan pengiriman demi kelancaran operasional armada mitra.",
                  "Menjaga tertib administrasi, legalitas NIB OSS, serta kepatuhan penuh terhadap prosedur pengadaan pemerintah (E-Katalog / SPJ).",
                  "Mengembangkan layanan multi-sektor sesuai KBLI resmi perusahaan (otomotif, pangan/agrokimia, IT, konstruksi, dan alat kesehatan).",
                ].map((m) => (
                  <li key={m} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-brand-navy text-white rounded-3xl p-7 shadow-xl space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-700">
                <div className="w-11 h-11 rounded-xl bg-brand-blue flex items-center justify-center">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-blue-300 font-semibold uppercase">
                    Identitas Legalitas
                  </p>
                  <h2 className="text-lg font-bold">{COMPANY_INFO.name}</h2>
                </div>
              </div>

              <dl className="space-y-3.5 text-sm">
                {[
                  { label: "NIB Resmi", value: COMPANY_INFO.nib },
                  { label: "Tanggal Terbit NIB", value: COMPANY_INFO.nibIssuedDate },
                  { label: "Status Modal", value: COMPANY_INFO.investmentStatus },
                  { label: "Telepon / WhatsApp", value: COMPANY_INFO.phoneDisplay },
                  { label: "Email", value: COMPANY_INFO.email },
                  { label: "Alamat Kantor", value: COMPANY_INFO.address },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="border-b border-slate-800 pb-2.5 last:border-0"
                  >
                    <dt className="text-xs text-slate-400">{row.label}</dt>
                    <dd className="font-semibold text-white mt-0.5">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-xs py-3 px-4 rounded-xl transition"
                >
                  <Store className="w-4 h-4" />
                  <span>Toko Resmi E-Katalog INAPROC</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Link
                    href="/layanan-nib"
                    className="flex-1 text-center bg-brand-blue hover:bg-brand-blueDark text-white font-semibold text-xs py-3 px-4 rounded-xl transition"
                  >
                    Lihat 30 KBLI NIB
                  </Link>
                  <a
                    href={getWhatsAppUrl("Halo CV Nia Jaya Abadi, saya ingin konsultasi.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-xs py-3 px-4 rounded-xl transition"
                  >
                    Hubungi WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alur Pengadaan */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1D20]">
              Alur Pengadaan Bersama{" "}
              <span className="text-brand-blue">CV Nia Jaya Abadi</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: Wrench,
                title: "Konsultasi & Cek Part",
                desc: "Kirim daftar kebutuhan sparepart, tipe kendaraan, atau spesifikasi teknis via RFQ / WhatsApp.",
              },
              {
                step: "02",
                icon: FileCheck2,
                title: "Penawaran & E-Katalog",
                desc: "Kami kirimkan penawaran harga transparan beserta kelengkapan administrasi pengadaan.",
              },
              {
                step: "03",
                icon: Truck,
                title: "Pengiriman & QC",
                desc: "Barang dicek kualitas & kecocokannya sebelum dikirim tepat waktu ke lokasi instansi/bengkel.",
              },
              {
                step: "04",
                icon: MapPin,
                title: "Serah Terima & SPJ",
                desc: "Serah terima resmi lengkap dengan faktur, berita acara, dan dukungan after-sales.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl p-6 shadow-card border border-slate-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-11 h-11 rounded-full bg-brand-blueSoft text-brand-blue flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </span>
                  <span className="text-2xl font-bold text-slate-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1A1D20]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#555B65] mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
