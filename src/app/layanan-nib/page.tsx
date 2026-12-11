"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  MapPin,
  Search,
  ShieldCheck,
  Store,
} from "lucide-react";
import {
  BUSINESS_PILLARS,
  COMPANY_INFO,
  KBLI_LIST,
} from "@/data/company";

export default function LayananNibPage() {
  const [selectedPillar, setSelectedPillar] = useState<string>("semua");
  const [search, setSearch] = useState("");

  const filteredKbli = useMemo(() => {
    return KBLI_LIST.filter((item) => {
      const matchPillar =
        selectedPillar === "semua" || item.pillar === selectedPillar;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.code.includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);
      return matchPillar && matchSearch;
    });
  }, [selectedPillar, search]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-soft-blue-gradient text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 bg-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>PERIZINAN BERUSAHA BERBASIS RISIKO (OSS)</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
              Legalitas & 30 Bidang Usaha (KBLI) Resmi CV Nia Jaya Abadi
            </h1>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              Seluruh layanan pengadaan barang dan jasa kami mengacu pada Nomor
              Induk Berusaha (NIB) resmi <strong>{COMPANY_INFO.nib}</strong> yang
              diterbitkan oleh Menteri Investasi / Kepala BKPM.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 space-y-10">
        {/* Official NIB Identity Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Building2,
              label: "Nama Pelaku Usaha",
              value: COMPANY_INFO.name,
              sub: COMPANY_INFO.investmentStatus,
            },
            {
              icon: BadgeCheck,
              label: "Nomor Induk Berusaha (NIB)",
              value: COMPANY_INFO.nib,
              sub: `Diterbitkan: ${COMPANY_INFO.nibIssuedDate}`,
            },
            {
              icon: FileCheck2,
              label: "Cakupan KBLI Terdaftar",
              value: "30 Kode KBLI Aktif",
              sub: "Otomotif, Pangan, IT, Konstruksi, Alkes",
            },
            {
              icon: MapPin,
              label: "Alamat Kantor Resmi",
              value: "Mangalli, Kec. Pallangga",
              sub: "Kab. Gowa, Sulawesi Selatan 92161",
            },
          ].map((card) => (
            <div key={card.label} className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-brand-blueSoft text-brand-blue flex items-center justify-center shrink-0">
                <card.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">{card.label}</p>
                <p className="text-sm font-bold text-[#1A1D20] mt-0.5">
                  {card.value}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{card.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 5 Pillars Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {BUSINESS_PILLARS.map((pillar) => {
            const active = selectedPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() =>
                  setSelectedPillar(active ? "semua" : pillar.id)
                }
                className={`text-left rounded-2xl p-5 border transition shadow-sm ${
                  active
                    ? "bg-brand-blue text-white border-brand-blue shadow-md"
                    : "bg-white text-[#1A1D20] border-slate-100 hover:border-brand-blue"
                }`}
              >
                <span
                  className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-2.5 ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-brand-blueSoft text-brand-blue"
                  }`}
                >
                  {pillar.kbliRange}
                </span>
                <h2 className="text-sm font-bold leading-snug">
                  {pillar.shortTitle}
                </h2>
                <p
                  className={`text-xs mt-1.5 line-clamp-3 ${
                    active ? "text-blue-100" : "text-slate-500"
                  }`}
                >
                  {pillar.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive KBLI Table */}
        <div className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#1A1D20]">
                Lampiran Daftar KBLI Resmi ({filteredKbli.length} Bidang)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Klik pilar di atas atau cari berdasarkan kode/nama KBLI untuk memfilter.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {selectedPillar !== "semua" && (
                <button
                  type="button"
                  onClick={() => setSelectedPillar("semua")}
                  className="text-xs font-semibold text-brand-blue bg-brand-blueSoft px-3.5 py-2 rounded-lg"
                >
                  Tampilkan Semua
                </button>
              )}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari kode KBLI (mis. 45301)..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue"
                />
              </div>
            </div>
          </div>

          <div className="px-6 pt-3 pb-1 md:hidden text-[11px] text-slate-400">
            Geser tabel ke samping untuk melihat detail risiko & status →
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-xs font-bold uppercase text-slate-500 border-b border-slate-100">
                  <th className="py-3.5 px-5">No</th>
                  <th className="py-3.5 px-5">Kode KBLI</th>
                  <th className="py-3.5 px-5">Judul Bidang Usaha</th>
                  <th className="py-3.5 px-5">Risiko</th>
                  <th className="py-3.5 px-5">Status Perizinan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredKbli.map((item) => (
                  <tr key={item.no} className="hover:bg-blue-50/30 transition">
                    <td className="py-3.5 px-5 text-slate-400 font-medium">
                      {item.no}
                    </td>
                    <td className="py-3.5 px-5">
                      <span className="inline-block font-bold text-brand-blue bg-brand-blueSoft px-2.5 py-1 rounded-md text-xs">
                        {item.code}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#1A1D20]">{item.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.location}
                      </p>
                    </td>
                    <td className="py-3.5 px-5">
                      <span className="text-xs font-medium text-slate-600">
                        {item.risk}
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{item.status}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-brand-navy text-white rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">
              Butuh Salinan Dokumen Legalitas untuk Verifikasi Vendor?
            </h3>
            <p className="text-sm text-slate-300 mt-1">
              Hubungi tim administrasi CV Nia Jaya Abadi untuk permintaan profil
              perusahaan, NIB, NPWP, dan penawaran resmi.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition"
            >
              <Store className="w-4 h-4" />
              <span>Toko INAPROC</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/kontak#rfq"
              className="bg-brand-blue hover:bg-brand-blueDark text-white font-semibold text-sm px-6 py-3 rounded-xl text-center transition"
            >
              Ajukan Permintaan Dokumen →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
