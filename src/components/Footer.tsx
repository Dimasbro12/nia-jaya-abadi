"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, getWhatsAppUrl } from "@/data/company";
import { trackEvent } from "@/lib/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-brand-navy text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Legal */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-sm shrink-0">
                <img
                  src="/logo.png"
                  alt="Logo CV Nia Jaya Abadi"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block text-base font-bold text-white tracking-tight">
                  CV NIA JAYA <span className="text-brand-red">ABADI</span>
                </span>
                <span className="block text-[11px] text-slate-400">
                  NIB: {COMPANY_INFO.nib}
                </span>
              </div>
            </div>
            <p className="text-[13.5px] leading-relaxed text-slate-300">
              Mitra resmi pengadaan suku cadang mobil, reparasi armada, serta penyediaan
              barang & jasa multi-sektor E-Katalog LKPP untuk instansi pemerintah, BUMN,
              dan swasta di Sulawesi Selatan.
            </p>
            <div className="flex flex-col items-start gap-2.5">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-3 py-1.5 rounded-full text-xs text-white">
                <ShieldCheck className="w-4 h-4 text-brand-green" />
                <span>Terverifikasi OSS • 30 KBLI Aktif</span>
              </div>
              <a
                href={COMPANY_INFO.inaprocUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_inaproc", { location: "footer_cta" })}
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold px-3.5 py-2 rounded-xl text-xs shadow-sm transition"
              >
                <Store className="w-4 h-4" />
                <span>Toko Resmi E-Katalog INAPROC</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-[15px] mb-4">Navigasi Cepat</h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { href: "/", label: "Beranda" },
                { href: "/tentang", label: "Tentang Kami" },
                { href: "/produk", label: "Katalog Produk Sparepart" },
                { href: "/layanan-nib", label: "Legalitas & 30 KBLI NIB" },
                { href: "/projek", label: "Portofolio Pengadaan" },
                { href: "/kontak", label: "Form Penawaran (RFQ)" },
                { href: "/admin", label: "Panel Admin" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-blue" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-white font-semibold transition"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>Toko E-Katalog INAPROC</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Pilar Usaha NIB */}
          <div>
            <h3 className="text-white font-semibold text-[15px] mb-4">
              Pilar Bidang Usaha (NIB)
            </h3>
            <ul className="space-y-2.5 text-[13.5px]">
              {[
                { label: "Suku Cadang Mobil (KBLI 45301)", href: "/produk" },
                { label: "Reparasi Mobil (KBLI 45201)", href: "/produk?kategori=jasa-reparasi" },
                { label: "Pangan, Beras & Pupuk (KBLI 46201–46652)", href: "/layanan-nib" },
                { label: "Software & Hosting IT (KBLI 58200–63112)", href: "/layanan-nib" },
                { label: "Konstruksi Gedung & Sipil (KBLI 41011–42102)", href: "/layanan-nib" },
                { label: "Alat Lab & Kedokteran (KBLI 46691)", href: "/layanan-nib" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-start gap-1.5 text-slate-300 hover:text-white transition"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-blue mt-1 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-[15px]">Informasi Kontak</h3>
            <ul className="space-y-3 text-[13px]">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-slate-400 text-[11px]">Telepon / WhatsApp</span>
                  <a
                    href={getWhatsAppUrl("Halo CV Nia Jaya Abadi, saya ingin konsultasi pengadaan sparepart.")}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("click_whatsapp", { location: "footer_phone" })}
                    className="text-white font-medium hover:text-brand-blue transition"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-slate-400 text-[11px]">Email Resmi</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white font-medium hover:text-brand-blue transition break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-slate-400 text-[11px]">Kantor & Toko</span>
                  <span className="text-slate-200 leading-snug block">
                    {COMPANY_INFO.address}
                  </span>
                </div>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-xs font-semibold text-white mb-2">
                Dapatkan Update Katalog & Harga
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-brand-green bg-white/5 px-3 py-2.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Terima kasih! Email Anda telah terdaftar.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex items-center bg-white rounded-full p-1 pl-4"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email instansi / Anda..."
                    className="w-full text-xs text-slate-800 bg-transparent outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-brand-blue hover:bg-brand-blueDark text-white text-xs font-semibold px-4 py-2 rounded-full shrink-0 transition"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">CV Nia Jaya Abadi</strong>. All rights reserved. NIB {COMPANY_INFO.nib}.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition inline-flex items-center gap-1"
            >
              <span>Katalog INAPROC</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link href="/layanan-nib" className="hover:text-white transition">
              Dokumen Legalitas NIB
            </Link>
            <Link href="/kontak" className="hover:text-white transition">
              Syarat & Ketentuan Pengadaan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
