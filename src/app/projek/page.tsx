import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ExternalLink, ShieldCheck, Store } from "lucide-react";
import { COMPANY_INFO, PROJECTS, getWhatsAppUrl } from "@/data/company";

export default function ProjekPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <section className="bg-brand-navy text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-200">
              <ShieldCheck className="w-4 h-4" />
              <span>PORTOFOLIO & PENGALAMAN</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Rekam Jejak Pengadaan & Pemeliharaan Armada
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Pengalaman CV Nia Jaya Abadi dalam mendukung operasional kendaraan
              dinas dan alat berat instansi pemerintah daerah — termasuk Dinas
              Lingkungan Hidup (DLH) dan Dinas Pekerjaan Umum (PU) — serta mitra
              swasta.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100 flex flex-col"
            >
              <div className="relative h-56 bg-slate-100 flex items-center justify-center p-6">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="max-h-full max-w-full object-contain"
                />
                <span className="absolute top-4 left-4 bg-brand-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                  {proj.category}
                </span>
                <span className="absolute top-4 right-4 bg-white text-slate-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {proj.year}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-bold text-brand-red uppercase tracking-wide">
                    {proj.client}
                  </p>
                  <h2 className="text-lg font-bold text-[#1A1D20] mt-1">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-[#555B65] mt-2 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{proj.value}</span>
                  </span>
                  <Link
                    href="/kontak#rfq"
                    className="inline-flex items-center gap-1 font-bold text-brand-blue hover:underline"
                  >
                    <span>Konsultasi Serupa</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-[#1A1D20]">
              Ingin Menjadikan CV Nia Jaya Abadi Mitra Pengadaan Anda?
            </h3>
            <p className="text-sm text-[#555B65] mt-1">
              Siap melayani pengadaan rutin instansi, OPD, bengkel, maupun
              kebutuhan suku cadang proyek.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-sm px-6 py-3.5 rounded-full transition"
            >
              <Store className="w-4 h-4" />
              <span>Toko INAPROC</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={getWhatsAppUrl(
                "Halo CV Nia Jaya Abadi, saya ingin mendiskusikan rencana pengadaan suku cadang / armada."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-sm px-6 py-3.5 rounded-full text-center transition"
            >
              Hubungi Tim Pengadaan via WA
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
