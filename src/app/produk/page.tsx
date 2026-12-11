"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  MessageCircle,
  Plus,
  Search,
  ShieldCheck,
  Store,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { COMPANY_INFO, getWhatsAppUrl } from "@/data/company";
import CategoryIcon from "@/components/CategoryIcon";

const BANNERS = [
  {
    badge: "E-KATALOG LKPP • KBLI 45301",
    title: "Suku Cadang Original & OEM Truk Operasional",
    subtitle:
      "Stok lengkap untuk Isuzu Elf NKR 71, Hino Dutro, Toyota Dyna, Mitsubishi Canter, dan Toyota Hilux — siap kirim cepat di Gowa & Sulawesi Selatan.",
    ctaLabel: "Minta Penawaran RFQ",
    ctaHref: "/kontak#rfq",
    images: [
      "/products/bak-rem-depan-nkr71.jpg",
      "/products/saringan-oli-isuzu.jpeg",
      "/products/aki-n70.jpeg",
    ],
  },
  {
    badge: "PELUMAS, FILTER & BAN ARMADA",
    title: "Paket Perawatan Berkala Kendaraan Dinas",
    subtitle:
      "Oli mesin diesel SAE 40, oli gardan Rored 90, filter solar/oli/udara, ban Dunlop, hingga layanan reparasi resmi KBLI 45201.",
    ctaLabel: "Konsultasi WhatsApp",
    ctaHref: getWhatsAppUrl(
      "Halo CV Nia Jaya Abadi, saya ingin konsultasi paket perawatan armada & sparepart."
    ),
    external: true,
    images: [
      "/products/oli-mesin-sae40.jpeg",
      "/products/ban-dunlop-r15.jpg",
      "/products/gomok-cobra-15kg.jpg",
    ],
  },
];

function formatRupiah(num: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
}

function ProdukCatalogContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("kategori") || "semua";

  const { products, categories, rfqDraftItems, addRfqDraftItem } = useStore();
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [query, setQuery] = useState("");
  const [bannerIdx, setBannerIdx] = useState(0);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat =
        selectedCat === "semua" || p.categorySlug === selectedCat;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.vehicleCompat.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [products, selectedCat, query]);

  const activeBanner = BANNERS[bannerIdx];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* 1. Top Promotional Banner Carousel (matching solusiklik.id/product) */}
        <div className="relative bg-catalog-banner rounded-3xl p-6 sm:p-10 text-white shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-bold tracking-wide">
                <ShieldCheck className="w-4 h-4" />
                <span>{activeBanner.badge}</span>
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                {activeBanner.title}
              </h1>
              <p className="text-sm sm:text-[15px] text-blue-100 leading-relaxed max-w-xl">
                {activeBanner.subtitle}
              </p>
              <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                {activeBanner.external ? (
                  <a
                    href={activeBanner.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border-2 border-white hover:bg-white hover:text-brand-blue text-white font-semibold text-sm px-6 py-2.5 rounded-full transition"
                  >
                    <span>{activeBanner.ctaLabel}</span>
                  </a>
                ) : (
                  <Link
                    href={activeBanner.ctaHref}
                    className="inline-flex items-center justify-center gap-2 border-2 border-white hover:bg-white hover:text-brand-blue text-white font-semibold text-sm px-6 py-2.5 rounded-full transition"
                  >
                    <span>{activeBanner.ctaLabel}</span>
                  </Link>
                )}
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-blue-50 text-brand-blue font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition"
                >
                  <Store className="w-4 h-4 text-brand-red" />
                  <span>Belanja di E-Katalog INAPROC</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              {activeBanner.images.map((img, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-2.5 shadow-md flex items-center justify-center aspect-square"
                >
                  <img
                    src={img}
                    alt="Produk unggulan"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Prev/Next + Dots */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {BANNERS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Banner ${i + 1}`}
                  onClick={() => setBannerIdx(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === bannerIdx ? "w-8 bg-white" : "w-2 bg-white/40"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Banner sebelumnya"
                onClick={() =>
                  setBannerIdx((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)
                }
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white hover:text-brand-blue flex items-center justify-center transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Banner selanjutnya"
                onClick={() => setBannerIdx((prev) => (prev + 1) % BANNERS.length)}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white hover:text-brand-blue flex items-center justify-center transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Elevated Horizontal Scrollable Category Filter Bar (matching solusiklik.id/product) */}
        <div className="bg-white rounded-2xl p-5 shadow-card border border-slate-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs font-semibold text-slate-500">
              Pilih Kategori Etalase — Geser untuk lihat kategori lain →
            </p>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari sparepart, NKR 71, Dutro, merk..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCat("semua")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold shrink-0 transition border ${
                selectedCat === "semua"
                  ? "bg-white text-brand-blue border-brand-blue shadow-sm"
                  : "bg-brand-blue text-white border-brand-blue hover:bg-brand-blueDark"
              }`}
            >
              <span>Semua Produk ({products.length})</span>
            </button>

            {categories.map((cat) => {
              const active = selectedCat === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.slug)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold shrink-0 transition border ${
                    active
                      ? "bg-white text-brand-blue border-brand-blue shadow-sm"
                      : "bg-brand-blue text-white border-brand-blue hover:bg-brand-blueDark"
                  }`}
                >
                  <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                  <span>{cat.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Daftar Produk Header + RFQ Draft Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-brand-blue rounded-full" />
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A1D20]">
                Daftar Produk{" "}
                <span className="text-brand-blue">({filteredProducts.length})</span>
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-brand-redSoft text-brand-red border border-brand-red/30 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm transition"
            >
              <Store className="w-4 h-4" />
              <span>Buka Toko INAPROC</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {rfqDraftItems.length > 0 && (
              <Link
                href="/kontak#rfq"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-red-700 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-md transition"
              >
                <FileText className="w-4 h-4" />
                <span>Lanjut Kirim RFQ ({rfqDraftItems.length} Item)</span>
              </Link>
            )}
          </div>
        </div>

        {/* 4. 4-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-card">
            <p className="text-slate-600 font-medium">
              Tidak ada produk yang cocok dengan pencarian &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCat("semua");
              }}
              className="mt-4 bg-brand-blue text-white text-sm font-semibold px-5 py-2 rounded-lg"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredProducts.map((product) => {
              const inRfq = rfqDraftItems.includes(
                `${product.name} (${product.sku})`
              );
              const waMessage = `Halo CV Nia Jaya Abadi, saya ingin menanyakan stok & penawaran untuk produk:\n- ${product.name}\n- SKU: ${product.sku}\n- Kendaraan: ${product.vehicleCompat}`;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-card hover:shadow-cardHover transition flex flex-col overflow-hidden group"
                >
                  {/* Top Studio Image Container */}
                  <div className="relative bg-gradient-to-b from-slate-50 to-white p-4">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                        {product.brand}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-md ${
                          product.stockStatus === "E-Katalog"
                            ? "bg-brand-blueSoft text-brand-blue"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {product.badge}
                      </span>
                    </div>

                    <div className="aspect-[4/3] flex items-center justify-center p-2">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                      />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 pt-2 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <p className="text-[11px] font-medium text-slate-400">
                        SKU: {product.sku}
                      </p>
                      <h3 className="text-[14px] font-bold uppercase text-brand-blue leading-snug mt-0.5 line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Cocok: <span className="font-medium text-slate-700">{product.vehicleCompat}</span>
                      </p>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <div className="flex items-baseline justify-between">
                        <span className="text-base font-bold text-[#1A1D20]">
                          {formatRupiah(product.price)}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          / {product.unit}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            addRfqDraftItem(`${product.name} (${product.sku})`)
                          }
                          className={`inline-flex items-center justify-center gap-1 text-xs font-semibold py-2 px-2.5 rounded-lg border transition ${
                            inRfq
                              ? "bg-brand-blueSoft text-brand-blue border-brand-blue"
                              : "bg-white text-slate-700 border-slate-200 hover:border-brand-blue hover:text-brand-blue"
                          }`}
                        >
                          {inRfq ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Di RFQ</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Pilih RFQ</span>
                            </>
                          )}
                        </button>

                        <a
                          href={getWhatsAppUrl(waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 bg-brand-green hover:bg-[#16a34a] text-white text-xs font-semibold py-2 px-2.5 rounded-lg transition whitespace-nowrap"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Pesan WA</span>
                        </a>
                      </div>
                      <a
                        href={COMPANY_INFO.inaprocUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 text-[11.5px] font-semibold text-brand-blue bg-brand-blueSoft/70 hover:bg-brand-blue hover:text-white py-1.5 px-2.5 rounded-lg transition"
                      >
                        <Store className="w-3.5 h-3.5" />
                        <span>Lihat di E-Katalog INAPROC</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProdukPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
          Memuat katalog produk CV Nia Jaya Abadi...
        </div>
      }
    >
      <ProdukCatalogContent />
    </Suspense>
  );
}
