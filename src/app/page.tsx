"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FileCheck2,
  Headphones,
  MapPin,
  MessageCircle,
  PackageCheck,
  Quote,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Truck,
  Wrench,
} from "lucide-react";
import {
  BUSINESS_PILLARS,
  COMPANY_INFO,
  PROJECTS,
  TESTIMONIALS,
  getWhatsAppUrl,
} from "@/data/company";
import { useStore } from "@/context/StoreContext";
import CategoryIcon from "@/components/CategoryIcon";

const HERO_SLIDES = [
  {
    title: "Suku Cadang Rem & Kopling Truk",
    subtitle: "Isuzu Elf NKR 71 • Hino Dutro • Toyota Dyna",
    badge: "KBLI 45301 • E-Katalog Ready",
    items: [
      { img: "/products/bak-rem-depan-nkr71.jpg", label: "Bak Rem NKR 71" },
      { img: "/products/bak-kopling-bawah-nkr71.jpg", label: "Bak Kopling Yusin" },
      { img: "/products/saringan-oli-isuzu.jpeg", label: "Filter Oli Isuzu" },
      { img: "/products/aki-n70.jpeg", label: "Aki N70 Heavy Duty" },
    ],
  },
  {
    title: "Pelumas, Filter & Kaki-Kaki Armada",
    subtitle: "Oli SAE 40 • King Pin • Ban Dunlop • Komatsu",
    badge: "Ready Stock Kab. Gowa",
    items: [
      { img: "/products/oli-mesin-sae40.jpeg", label: "Oli Mesin SAE 40" },
      { img: "/products/king-pin-nkr71.jpg", label: "King Pin NKR 71" },
      { img: "/products/ban-dunlop-r15.jpg", label: "Ban Dunlop R15" },
      { img: "/products/roller-komatsu-pc78.jpg", label: "Roller Komatsu PC78" },
    ],
  },
  {
    title: "Kelistrikan 12V/24V & Pengadaan NIB",
    subtitle: "Dinamo Starter • Osram H4 • Beras & Agrokimia",
    badge: "NIB 0702240091428",
    items: [
      { img: "/products/dinamo-starter-nkr71.jpg", label: "Dinamo Starter 24V" },
      { img: "/products/balon-h4-osram.jpg", label: "Lampu Osram H4" },
      { img: "/products/vbelt-dutro.jpg", label: "V-Belt Hino Dutro" },
      { img: "/products/beras-putih.jpg", label: "Pangan KBLI 46311" },
    ],
  },
];

const PARTNER_BRANDS = [
  "ISUZU GENUINE",
  "HINO DUTRO",
  "TOYOTA DYNA",
  "MITSUBISHI FUSO",
  "DUNLOP TIRES",
  "YUASA BATTERY",
  "OSRAM GERMANY",
  "PERTAMINA LUBRICANTS",
  "SAKURA FILTER",
  "555 JAPAN",
  "KOMATSU PARTS",
  "E-KATALOG LKPP",
];

export default function HomePage() {
  const { categories, products } = useStore();
  const [heroSlide, setHeroSlide] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroSlide];

  const nextTestimonial = () =>
    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () =>
    setTestimonialIdx(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );

  const visibleTestimonials = [
    TESTIMONIALS[testimonialIdx % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIdx + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIdx + 2) % TESTIMONIALS.length],
  ];

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION (2-Column Split, White Background) */}
      <section className="bg-white pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 bg-brand-blueSoft text-brand-blue px-3.5 py-1.5 rounded-full text-xs font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Resmi Terdaftar OSS • NIB {COMPANY_INFO.nib}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1A1D20] leading-[1.2] tracking-tight">
                Solusi Pengadaan Suku Cadang Mobil &{" "}
                <span className="text-brand-red">E-Katalog LKPP</span> untuk
                Instansi & Armada
              </h1>

              <p className="text-[#555B65] text-[15px] sm:text-base leading-relaxed">
                <strong>CV Nia Jaya Abadi</strong> menghadirkan pengadaan suku
                cadang kendaraan dinas, truk operasional (Isuzu NKR 71, Hino
                Dutro, Dyna, Hilux), jasa reparasi mobil, serta layanan
                multi-sektor resmi sesuai 30 KBLI NIB.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(
                    "Halo CV Nia Jaya Abadi, saya ingin konsultasi pengadaan suku cadang mobil / E-Katalog."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Hubungi Kami</span>
                </a>
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition"
                >
                  <Store className="w-4 h-4" />
                  <span>Toko INAPROC</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  href="/produk"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-blueSoft text-brand-blue border-2 border-brand-blue font-semibold text-sm sm:text-[15px] px-5 py-3 rounded-full transition"
                >
                  <span>Katalog ({products.length}+)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Social Proof Row (matching solusiklik.id) */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-6">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    Dipercaya Instansi & Armada
                  </p>
                  <div className="flex items-center -space-x-2">
                    {["DLH", "PU", "GWA", "OPD"].map((tag, i) => (
                      <div
                        key={tag}
                        className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${
                          [
                            "bg-brand-blue",
                            "bg-brand-navy",
                            "bg-brand-red",
                            "bg-emerald-600",
                          ][i]
                        }`}
                      >
                        {tag}
                      </div>
                    ))}
                    <div className="w-9 h-9 rounded-full border-2 border-white bg-brand-blueSoft text-brand-blue flex items-center justify-center text-xs font-bold shadow-sm">
                      +
                    </div>
                  </div>
                </div>

                <div className="h-10 w-px bg-slate-200 hidden sm:block" />

                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                    <span className="text-xs font-semibold text-slate-600 ml-1">
                      (4.9/5)
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-2xl font-bold text-[#1A1D20]">
                      4.9+
                    </span>
                    <span className="text-xs text-slate-500">
                      Review Positif Mitra & Instansi
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right: Studio Product Collage Slideshow */}
            <div className="lg:col-span-6">
              <div className="relative bg-[#F8FAFC] border border-slate-200/80 rounded-3xl p-4 sm:p-6 shadow-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="min-w-0">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blueSoft px-3 py-1 rounded-full">
                      {currentSlide.badge}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-[#1A1D20] mt-2">
                      {currentSlide.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {currentSlide.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setHeroSlide(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === heroSlide
                            ? "w-7 bg-brand-blue"
                            : "w-2 bg-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  {currentSlide.items.map((item) => (
                    <Link
                      key={item.label}
                      href="/produk"
                      className="group bg-white rounded-2xl p-3 border border-slate-100 shadow-sm hover:shadow-cardHover hover:border-brand-blue/30 transition"
                    >
                      <div className="aspect-[4/3] rounded-xl bg-slate-50 overflow-hidden flex items-center justify-center p-2">
                        <img
                          src={item.img}
                          alt={item.label}
                          className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#1A1D20] mt-2.5 truncate text-center">
                        {item.label}
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 bg-white rounded-xl px-3.5 sm:px-4 py-2.5 border border-slate-100 text-xs">
                  <span className="flex items-center gap-2 font-medium text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                    <span>Foto Asli Stok CV Nia Jaya Abadi</span>
                  </span>
                  <Link
                    href="/produk"
                    className="font-bold text-brand-blue hover:underline shrink-0"
                  >
                    Semua Etalase →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POSITIONING QUOTE + 4-COLUMN KPI STATS BAR */}
      <section className="py-12 bg-[#F8FAFC] border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-base sm:text-lg text-[#333840] max-w-4xl mx-auto leading-relaxed">
            &ldquo;<strong>CV Nia Jaya Abadi</strong> hadir sebagai mitra
            pengadaan strategis untuk{" "}
            <strong className="text-brand-blue">
              suku cadang kendaraan dinas, armada truk, jasa reparasi mobil, dan
              komoditas pengadaan resmi
            </strong>{" "}
            — didukung legalitas lengkap <strong>NIB {COMPANY_INFO.nib}</strong>{" "}
            dan standar administrasi pengadaan pemerintah.&rdquo;
          </p>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0 lg:divide-x divide-slate-200 bg-white rounded-2xl shadow-card border border-slate-100 py-6">
            {[
              { num: "360", suffix: "+", label: "Item Suku Cadang & Komoditas" },
              { num: "30", suffix: "", label: "Kode KBLI Resmi di NIB OSS" },
              { num: "100", suffix: "%", label: "Legalitas & Dokumen SPJ Lengkap" },
              { num: "24/7", suffix: "", label: "Konsultasi & Respon Cepat WA" },
            ].map((stat) => (
              <div key={stat.label} className="px-4 sm:px-6 py-2 text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1D20]">
                  {stat.num}
                  <span className="text-brand-blue">{stat.suffix}</span>
                </div>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MENGAPA MEMILIH KAMI (Soft Blush Gradient + Tilted Red Card + 3 Blue-Top Cards) */}
      <section className="bg-blush-gradient py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-1.5 bg-brand-blueSoft text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-brand-blue" />
                <span>Mengapa Memilih Kami</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#1A1D20] leading-tight">
                Unggulan Sebagai Vendor{" "}
                <span className="text-brand-red">
                  Pengadaan Suku Cadang & E-Katalog LKPP
                </span>
              </h2>

              <p className="text-[#555B65] text-[15px] leading-relaxed">
                Kami memahami pentingnya keandalan armada operasional instansi
                dan ketertiban dokumen pengadaan. CV Nia Jaya Abadi melayani
                mulai dari identifikasi part sesuai tipe kendaraan, penawaran
                harga transparan, hingga pengiriman tepat waktu di Kabupaten
                Gowa dan Sulawesi Selatan.
              </p>

              {/* 3 Mini-KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "100% Vendor Resmi",
                    desc: "NIB 0702240091428 & Sertifikat Standar",
                  },
                  {
                    icon: Headphones,
                    title: "24/7 Konsultasi",
                    desc: "Cek kecocokan part & estimasi cepat",
                  },
                  {
                    icon: FileCheck2,
                    title: "LKPP E-Katalog",
                    desc: "Siap administrasi SPJ & instansi",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-4 shadow-card border border-slate-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-blueSoft text-brand-blue flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-[#1A1D20]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Blue Rounded Card with Tilted Red Accent Card Behind + Floating Trust Pill */}
            <div className="lg:col-span-5 flex justify-center px-2 sm:px-0 mt-4 lg:mt-0">
              <div className="relative w-full max-w-[420px]">
                {/* Tilted Red Accent Card Behind */}
                <div className="absolute -inset-1.5 sm:-inset-2 bg-brand-red rounded-3xl rotate-2 sm:rotate-3 opacity-90 shadow-lg" />

                {/* Main Royal Blue Card */}
                <div className="relative bg-soft-blue-gradient rounded-3xl p-5 sm:p-6 text-white shadow-xl">
                  {/* Floating White Trust Pill at Top-Right */}
                  <div className="absolute -top-4 right-2 sm:-right-4 bg-white text-[#1A1D20] rounded-2xl px-3.5 sm:px-4 py-2 sm:py-2.5 shadow-lg border border-slate-100 flex items-center gap-2 sm:gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-xs font-bold">Vendor Resmi OSS</p>
                      <p className="text-[10px] text-slate-500">
                        Pengadaan Sesuai Regulasi
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 space-y-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15">
                      <p className="text-[11px] uppercase tracking-wider text-blue-100 font-semibold">
                        Legalitas Perusahaan Terverifikasi
                      </p>
                      <h3 className="text-xl font-bold mt-1">
                        {COMPANY_INFO.name}
                      </h3>
                      <p className="text-xs text-blue-100 mt-1">
                        NIB: {COMPANY_INFO.nib} • Terbit {COMPANY_INFO.nibIssuedDate}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white rounded-xl p-2.5">
                        <img
                          src="/products/bak-rem-depan-dutro.jpg"
                          alt="Suku cadang rem"
                          className="w-full h-24 object-contain"
                        />
                      </div>
                      <div className="bg-white rounded-xl p-2.5">
                        <img
                          src="/products/saringan-oli-isuzu.jpeg"
                          alt="Saringan oli original"
                          className="w-full h-24 object-contain"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-white/10 rounded-xl px-4 py-3">
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                        <span>Pallangga, Kab. Gowa — Sulsel</span>
                      </span>
                      <a
                        href={COMPANY_INFO.inaprocUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-amber-300 hover:text-white underline"
                      >
                        <span>Toko INAPROC</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Advantage Cards with Thin Royal-Blue Top Border */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: "Identifikasi Part & Kajian Armada",
                desc: "Membantu memastikan nomor part dan spesifikasi sesuai tipe kendaraan dinas (Isuzu NKR 71, Hino Dutro, Dyna, Hilux, Canter) sebelum pengadaan.",
              },
              {
                icon: PackageCheck,
                title: "Suku Cadang Teruji & Original/OEM",
                desc: "Menyediakan merek terpercaya (Isuzu Genuine, Yuasa, Dunlop, Osram, Pertamina, 555, Yusin, GPS) dengan kualitas terjamin.",
              },
              {
                icon: FileCheck2,
                title: "Dokumen & Administrasi Lengkap",
                desc: "Didukung NIB, NPWP, Akta Perusahaan, rekening perusahaan, faktur, dan dokumen pendukung SPJ/E-Katalog sesuai ketentuan.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-7 shadow-card border border-slate-100 border-t-4 border-t-brand-blue text-center hover:shadow-cardHover transition"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-brand-blue text-white flex items-center justify-center shadow-md mb-5">
                  <card.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#1A1D20] mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[13.5px] text-[#555B65] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUK UNGGULAN (5x2 Category Grid + Stacked Numbered Etalase List) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blush-gradient rounded-3xl p-6 sm:p-10 border border-rose-100/60">
            {/* Heading with Vertical Blue Accent Bar */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="flex items-start gap-3.5">
                <div className="w-1.5 h-12 bg-brand-blue rounded-full shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    Etalase Katalog & Bidang NIB
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1D20]">
                    Kategori <span className="text-brand-red">Produk Unggulan</span>
                  </h2>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-red bg-white border border-brand-red/25 hover:bg-brand-red hover:text-white px-4 py-2 rounded-full transition"
                >
                  <Store className="w-4 h-4" />
                  <span>Toko INAPROC</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/produk"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
                >
                  <span>Buka Katalog Lengkap</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* 5x2 Grid (10 Category Cards with Red Icons) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.slice(0, 10).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/produk?kategori=${cat.slug}`}
                  className="group bg-white rounded-2xl p-5 shadow-card border border-slate-100 hover:border-brand-blue hover:shadow-cardHover transition flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-redSoft text-brand-red flex items-center justify-center mb-3.5 group-hover:bg-brand-blue group-hover:text-white transition">
                    <CategoryIcon name={cat.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="text-[13.5px] font-bold text-[#1A1D20] leading-snug">
                    {cat.name}
                  </h3>
                  <span className="text-[11px] text-slate-400 mt-1.5">
                    KBLI {cat.kbliCode}
                  </span>
                </Link>
              ))}
            </div>

            {/* Stacked Horizontal Summary Cards with Numbered Red Headings */}
            <div className="mt-10 space-y-3">
              {categories.slice(0, 6).map((cat, idx) => (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:border-brand-blue/40 transition"
                >
                  <div>
                    <h3 className="text-sm sm:text-[15px] font-bold text-brand-red">
                      {idx + 1}. {cat.name}{" "}
                      <span className="text-xs font-medium text-slate-400">
                        (KBLI {cat.kbliCode})
                      </span>
                    </h3>
                    <p className="text-xs sm:text-[13.5px] text-[#555B65] mt-1">
                      {cat.sampleItems}
                    </p>
                  </div>
                  <Link
                    href={`/produk?kategori=${cat.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue bg-brand-blueSoft hover:bg-brand-blue hover:text-white px-4 py-2 rounded-lg shrink-0 transition self-start md:self-center"
                  >
                    <span>Lihat Produk</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FULL-BLEED ROYAL BLUE TESTIMONIALS CAROUSEL */}
      <section className="bg-brand-blueDark py-16 lg:py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Kepercayaan Mitra & Instansi
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                Apa Kata Mitra Tentang CV Nia Jaya Abadi
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Testimoni sebelumnya"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-brand-blue flex items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Testimoni selanjutnya"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-brand-blue flex items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTestimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white text-[#1A1D20] rounded-2xl p-6 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-brand-blue/25 mb-3" />
                  <p className="text-[13.5px] text-[#555B65] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-brand-blue">
                      {t.name}
                    </p>
                    <p className="text-xs text-slate-500">{t.location}</p>
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 6-CARD VALUE PROPOSITION GRID (3x2 Soft-Gray Cards) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 bg-brand-blueSoft text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>Standar Layanan Kami</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1D20]">
              Keunggulan Pengadaan Bersama{" "}
              <span className="text-brand-red">CV Nia Jaya Abadi</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: "Kajian Spesifikasi Teknis",
                desc: "Pengecekan kecocokan nomor part dan tipe kendaraan sebelum pemesanan agar tidak terjadi salah kirim.",
              },
              {
                icon: ShieldCheck,
                title: "Produk Teruji & Bergaransi",
                desc: "Suku cadang original dan OEM pilihan dengan performa tangguh untuk operasional harian armada berat.",
              },
              {
                icon: Clock,
                title: "Pengiriman Tepat Waktu",
                desc: "Stok lokal di Kabupaten Gowa mempercepat pengiriman ke instansi dan bengkel di seluruh Sulawesi Selatan.",
              },
              {
                icon: Truck,
                title: "Dukungan Bengkel & Reparasi",
                desc: "Selain suplai part, kami memiliki izin resmi KBLI 45201 Reparasi Mobil dengan Sertifikat Standar Terbit.",
              },
              {
                icon: Headphones,
                title: "After Sales Responsif",
                desc: "Layanan purna jual dan penggantian cepat apabila terdapat ketidaksesuaian spesifikasi barang.",
              },
              {
                icon: FileCheck2,
                title: "Dokumen Pengadaan Lengkap",
                desc: "Siap menyediakan penawaran harga, faktur resmi, surat pernyataan, dan kelengkapan E-Katalog / SPJ.",
              },
            ].map((val) => (
              <div
                key={val.title}
                className="bg-[#F8FAFC] hover:bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-card transition"
              >
                <div className="w-12 h-12 rounded-full bg-brand-blue text-white flex items-center justify-center mb-4 shadow-sm">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#1A1D20] mb-2">
                  {val.title}
                </h3>
                <p className="text-[13.5px] text-[#555B65] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 5 PILAR BIDANG USAHA RESMI SESUAI NIB (0702240091428) */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex items-start gap-3.5">
              <div className="w-1.5 h-12 bg-brand-blue rounded-full shrink-0 mt-1" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Legalitas Resmi OSS • NIB {COMPANY_INFO.nib}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1D20]">
                  5 Pilar Bidang Usaha{" "}
                  <span className="text-brand-red">Sesuai NIB Perusahaan</span>
                </h2>
              </div>
            </div>
            <Link
              href="/layanan-nib"
              className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blueDark text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition self-start md:self-auto"
            >
              <span>Lihat Semua 30 KBLI</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className={`bg-white rounded-2xl p-6 shadow-card border border-slate-100 flex flex-col justify-between ${
                  idx === 0 ? "md:col-span-2 lg:col-span-1 ring-2 ring-brand-blue/20" : ""
                }`}
              >
                <div>
                  <span className="inline-block text-[11px] font-bold text-brand-blue bg-brand-blueSoft px-3 py-1 rounded-full mb-3">
                    {pillar.kbliRange}
                  </span>
                  <h3 className="text-lg font-bold text-[#1A1D20]">
                    {pillar.title}
                  </h3>
                  <p className="text-[13px] text-[#555B65] mt-2 leading-relaxed">
                    {pillar.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {pillar.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-600">
                    {pillar.badge}
                  </span>
                  <Link
                    href="/layanan-nib"
                    className="font-bold text-brand-blue hover:underline"
                  >
                    Detail →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REGIONAL REACH / TRUST SECTION + DARK CHARCOAL PILL BAR */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#1A1D20] leading-tight">
                Partner Terpercaya Pengadaan Suku Cadang di{" "}
                <span className="text-brand-red">
                  Kab. Gowa & Sulawesi Selatan
                </span>
              </h2>
              <p className="text-[#555B65] text-[15px] leading-relaxed">
                Berlokasi strategis di Jl. Poros Pallangga No. 27, Kabupaten
                Gowa, CV Nia Jaya Abadi melayani kebutuhan pengadaan suku cadang
                armada dinas, kendaraan operasional lapangan, bengkel mitra,
                hingga sektor komoditas lainnya secara cepat dan transparan.
              </p>
              <p className="text-[#555B65] text-[15px] leading-relaxed">
                Dengan pengalaman menangani pengadaan multi-periode untuk
                instansi pemerintah daerah seperti Dinas Lingkungan Hidup (DLH)
                dan Dinas Pekerjaan Umum (PU), kami memastikan ketepatan
                spesifikasi, ketersediaan barang, dan kelancaran administrasi.
              </p>

              {/* Signature Dark Charcoal Pill Bar with Embedded Blue CTA (from solusiklik.id) */}
              <div className="inline-flex flex-wrap items-center justify-between gap-3 sm:gap-4 bg-brand-charcoal text-white rounded-2xl sm:rounded-full px-4 py-3 sm:pl-5 sm:pr-2 sm:py-2 shadow-lg w-full sm:w-auto max-w-full">
                <div className="flex items-center gap-2.5 text-sm font-semibold">
                  <Shield className="w-5 h-5 text-brand-blue shrink-0" />
                  <span>Cepat. Terpercaya. Berkualitas.</span>
                </div>
                <Link
                  href="/projek"
                  className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blueDark text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition"
                >
                  <span>Projek Kami</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative bg-brand-blueSoft rounded-3xl p-6 border border-blue-100">
                <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-brand-blue text-white flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-brand-blue uppercase">
                        Area Layanan Utama
                      </p>
                      <h3 className="text-base font-bold text-[#1A1D20]">
                        Sulawesi Selatan & Indonesia Timur
                      </h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-slate-700">
                    {[
                      "Kabupaten Gowa",
                      "Kota Makassar",
                      "Kab. Takalar & Maros",
                      "Kab. Jeneponto & Bantaeng",
                      "Sulawesi Selatan",
                      "Pengiriman Nasional",
                    ].map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-brand-blue" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Dark Charcoal Callout Box */}
                <div className="mt-4 bg-brand-charcoal text-white rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-slate-400">
                      Kantor & Toko Pusat
                    </p>
                    <p className="text-xs sm:text-sm font-semibold">
                      Jl. Poros Pallangga No. 27, Mangalli, Gowa
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-brand-green/20 text-brand-green px-3 py-1 rounded-full shrink-0">
                    Buka
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FEATURED PROJECTS BENTO GRID */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="flex items-start gap-3.5">
              <div className="w-1.5 h-12 bg-brand-blue rounded-full shrink-0 mt-1" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Rekam Jejak Pengadaan
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1D20]">
                  Projek & <span className="text-brand-red">Pengalaman Kami</span>
                </h2>
              </div>
            </div>
            <Link
              href="/projek"
              className="text-sm font-semibold text-brand-blue hover:underline inline-flex items-center gap-1"
            >
              <span>Lihat Semua Projek</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {PROJECTS.map((proj, idx) => (
              <div
                key={proj.id}
                className={`group relative rounded-3xl overflow-hidden shadow-card min-h-[270px] bg-slate-900 ${
                  idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5"
                }`}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A] via-[#0D1B2A]/65 to-transparent" />
                <div className="relative h-full p-6 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full">
                      {proj.category}
                    </span>
                    <span className="text-xs font-semibold text-blue-200">
                      {proj.year}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-4 pt-12">
                    <div>
                      <p className="text-xs text-blue-200 font-medium">
                        {proj.client}
                      </p>
                      <h3 className="text-base sm:text-lg font-bold leading-snug mt-1">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1.5">
                        {proj.value}
                      </p>
                    </div>
                    <Link
                      href="/projek"
                      aria-label={proj.title}
                      className="w-10 h-10 rounded-full bg-brand-blue hover:bg-brand-blueDark text-white flex items-center justify-center shrink-0 shadow-md transition"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. INFINITE LOGO MARQUEE (Mitra & Merek Suku Cadang) */}
      <section className="py-14 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1A1D20]">
            Merek Suku Cadang & <span className="text-brand-blue">Mitra Pengadaan</span>
          </h2>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap gap-6">
            {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, idx) => (
              <div
                key={`${brand}-${idx}`}
                className="px-6 py-3.5 bg-[#F8FAFC] border border-slate-200/80 rounded-xl text-sm font-bold tracking-wide text-slate-700 shrink-0"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONSULTATION SPLIT CTA + PRE-FOOTER OVERLAY BANNER */}
      <section className="pt-8 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Consultation Split CTA */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#F8FAFC] rounded-3xl p-6 sm:p-10 border border-slate-100">
            <div className="lg:col-span-5">
              <div className="bg-soft-blue-gradient rounded-2xl p-5 text-white">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-2">
                    <img
                      src="/products/aki-yuasa-40.jpeg"
                      alt="Aki Yuasa"
                      className="w-full h-24 object-contain"
                    />
                  </div>
                  <div className="bg-white rounded-xl p-2">
                    <img
                      src="/products/tierod-pendek-nkr71.jpg"
                      alt="Tie Rod NKR 71"
                      className="w-full h-24 object-contain"
                    />
                  </div>
                </div>
                <p className="text-xs text-blue-100 mt-4 text-center font-medium">
                  Konsultasi Pengadaan E-Katalog, Bengkel & Penawaran Harga
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-brand-blueSoft text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>KONSULTASI PENGADAAN</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1D20]">
                Butuh Penawaran Cepat untuk Kebutuhan Armada atau Instansi Anda?
              </h2>
              <p className="text-[14.5px] text-[#555B65] leading-relaxed">
                Kirimkan daftar suku cadang, tipe kendaraan, atau kebutuhan
                pengadaan sesuai bidang NIB kami. Tim CV Nia Jaya Abadi siap
                menyiapkan estimasi harga dan kelengkapan dokumen dengan cepat.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                <Link
                  href="/kontak#rfq"
                  className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blueDark text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-sm transition"
                >
                  <span>Isi Form Penawaran (RFQ)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-sm transition"
                >
                  <Store className="w-4 h-4" />
                  <span>Buka Toko INAPROC</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Halo CV Nia Jaya Abadi, saya ingin meminta penawaran harga pengadaan."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#1A1D20] border border-slate-200 font-semibold text-sm px-6 py-3 rounded-lg transition"
                >
                  <span>Hubungi WA {COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Pre-Footer Dark Overlay Banner (matching solusiklik.id) */}
          <div className="relative rounded-3xl overflow-hidden bg-brand-navy text-white px-6 py-10 sm:px-12 sm:py-12 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-blueDark/90 to-brand-blue/80" />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                  Solusi Cerdas Pengadaan Suku Cadang Mobil & Kebutuhan Instansi
                </h2>
                <p className="text-sm text-blue-100 mt-2">
                  CV Nia Jaya Abadi — NIB {COMPANY_INFO.nib} • Jl. Poros
                  Pallangga No. 27, Kab. Gowa, Sulawesi Selatan.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-brand-navy font-semibold text-sm sm:text-base px-6 py-3.5 sm:py-4 rounded-full shadow-lg transition"
                >
                  <Store className="w-5 h-5 text-brand-red" />
                  <span>Toko INAPROC</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Halo CV Nia Jaya Abadi, saya ingin konsultasi pengadaan."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-sm sm:text-base px-7 py-3.5 sm:py-4 rounded-full shadow-lg transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Hubungi Kami</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
