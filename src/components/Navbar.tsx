"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ExternalLink,
  FileCheck2,
  Menu,
  ShoppingCart,
  Store,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { COMPANY_INFO } from "@/data/company";
import { trackEvent } from "@/lib/site";
import CategoryIcon from "./CategoryIcon";

export default function Navbar() {
  const pathname = usePathname();
  const { categories, rfqDraftItems } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [produkDropdown, setProdukDropdown] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tentang", label: "Tentang Kami" },
    { href: "/produk", label: "Produk", hasDropdown: true },
    { href: "/layanan-nib", label: "Bidang NIB" },
    { href: "/projek", label: "Projek" },
    { href: "/kontak", label: "Kontak Kami" },
    { href: "/admin", label: "Admin" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] sm:h-[76px] gap-3">
          {/* Left: Brand Logo Lockup */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-blueSoft/70 border border-brand-blue/15 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition shrink-0">
              <img
                src="/logo.png"
                alt="Logo CV Nia Jaya Abadi"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-[14px] sm:text-[15px] font-bold tracking-tight text-[#1A1D20] whitespace-nowrap">
                NIA JAYA <span className="text-brand-red">ABADI</span>
              </span>
              <span className="block text-[9.5px] sm:text-[10px] font-medium text-slate-500 tracking-wide uppercase whitespace-nowrap">
                CV • Suku Cadang & Pengadaan
              </span>
            </div>
          </Link>

          {/* Center: Horizontal Navigation Links (xl+ = 1280px+ agar tidak pernah bentrok) */}
          <nav className="hidden xl:flex items-center gap-1 shrink-0">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setProdukDropdown(true)}
                  onMouseLeave={() => setProdukDropdown(false)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 px-2.5 py-2 text-[13.5px] rounded-lg whitespace-nowrap transition ${
                      isActive(link.href)
                        ? "font-bold text-brand-blue"
                        : "font-medium text-[#333840] hover:text-brand-blue"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </Link>

                  {produkDropdown && (
                    <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-4 grid grid-cols-2 gap-2">
                        {categories.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/produk?kategori=${cat.slug}`}
                            onClick={() => setProdukDropdown(false)}
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-brand-blueSoft/70 transition group"
                          >
                            <div className="w-9 h-9 rounded-lg bg-brand-redSoft text-brand-red flex items-center justify-center shrink-0 group-hover:bg-brand-blue group-hover:text-white transition">
                              <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-[#1A1D20] truncate">
                                {cat.shortName}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                KBLI {cat.kbliCode}
                              </p>
                            </div>
                          </Link>
                        ))}
                        <div className="col-span-2 pt-2.5 mt-1 border-t border-slate-100 flex items-center justify-between gap-2 px-2">
                          <a
                            href={COMPANY_INFO.inaprocUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red hover:underline"
                          >
                            <Store className="w-3.5 h-3.5" />
                            <span>Buka Toko Resmi INAPROC</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <Link
                            href="/produk"
                            onClick={() => setProdukDropdown(false)}
                            className="text-xs font-semibold text-brand-blue hover:underline"
                          >
                            Lihat Semua Produk →
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-2 text-[13.5px] rounded-lg whitespace-nowrap transition ${
                    isActive(link.href)
                      ? "font-bold text-brand-blue"
                      : "font-medium text-[#333840] hover:text-brand-blue"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Right: INAPROC Store + Solid Royal-Blue RFQ CTA Button (xl+) */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_inaproc", { location: "navbar_desktop" })}
              className="inline-flex items-center gap-1.5 bg-brand-redSoft hover:bg-brand-red text-brand-red hover:text-white font-semibold text-[13px] px-3.5 py-2.5 rounded-[8px] border border-brand-red/20 transition whitespace-nowrap"
            >
              <Store className="w-3.5 h-3.5" />
              <span>INAPROC</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link
              href="/kontak#rfq"
              className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blueDark text-white font-semibold text-[13px] px-3.5 py-2.5 rounded-[8px] shadow-sm transition whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Penawaran</span>
              {rfqDraftItems.length > 0 && (
                <span className="ml-0.5 bg-brand-red text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {rfqDraftItems.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile/Tablet/Compact-Laptop Quick Actions + Menu Toggle (< 1280px) */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-brand-redSoft hover:bg-brand-red text-brand-red hover:text-white font-semibold text-xs px-3 py-2 rounded-lg border border-brand-red/20 transition whitespace-nowrap"
            >
              <Store className="w-3.5 h-3.5" />
              <span>INAPROC</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <Link
              href="/kontak#rfq"
              className="hidden md:inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blueDark text-white font-semibold text-xs px-3 py-2 rounded-lg shadow-sm transition whitespace-nowrap"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Penawaran</span>
              {rfqDraftItems.length > 0 && (
                <span className="bg-brand-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {rfqDraftItems.length}
                </span>
              )}
            </Link>
            {rfqDraftItems.length > 0 && (
              <Link
                href="/kontak#rfq"
                aria-label="Draft Penawaran RFQ"
                className="md:hidden relative p-2 rounded-lg bg-brand-blueSoft text-brand-blue"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {rfqDraftItems.length}
                </span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile, Tablet & Compact-Laptop Drawer (< 1280px) */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 shadow-lg max-h-[calc(100vh-72px)] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-[14px] ${
                  isActive(link.href)
                    ? "bg-brand-blueSoft text-brand-blue font-bold"
                    : "text-slate-700 font-medium hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={COMPANY_INFO.inaprocUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-sm transition"
              >
                <Store className="w-4 h-4" />
                <span>Toko Resmi E-Katalog INAPROC</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/layanan-nib"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-blueSoft text-brand-blue font-semibold text-sm px-4 py-2.5 rounded-lg"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Cek Legalitas NIB {COMPANY_INFO.nib}</span>
              </Link>
              <Link
                href="/kontak#rfq"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 bg-brand-blue text-white font-semibold text-sm px-4 py-2.5 rounded-lg"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>
                  Minta Penawaran (RFQ)
                  {rfqDraftItems.length > 0 ? ` (${rfqDraftItems.length})` : ""}
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
