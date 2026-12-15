"use client";

import React, { useEffect, useState } from "react";
import {
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Category, LOCAL_PRODUCT_IMAGES, Product, RfqMessage } from "@/data/products";
import { COMPANY_INFO, KBLI_LIST } from "@/data/company";

type TabType = "produk" | "kategori" | "rfq";

function formatRupiah(num: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
}

export default function AdminPage() {
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    resetDemoData,
  } = useStore();

  const [authChecking, setAuthChecking] = useState(true);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("produk");
  const [searchProduct, setSearchProduct] = useState("");

  // Real server-side RFQs
  const [rfqs, setRfqs] = useState<RfqMessage[]>([]);
  const [rfqStorageMode, setRfqStorageMode] = useState<"redis" | "memory">("memory");
  const [rfqLoading, setRfqLoading] = useState(false);

  // Product modal state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState<Omit<Product, "id">>({
    name: "",
    sku: "",
    categorySlug: "sistem-rem",
    brand: "",
    vehicleCompat: "",
    price: 0,
    unit: "Pcs",
    stockStatus: "Ready Stock",
    badge: "Ready Stock",
    image: LOCAL_PRODUCT_IMAGES[0],
    description: "",
  });

  // Category modal state
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [catForm, setCatForm] = useState<Omit<Category, "id">>({
    slug: "",
    name: "",
    shortName: "",
    kbliCode: "45301",
    iconName: "Package",
    description: "",
    sampleItems: "",
  });

  const fetchServerRfqs = async () => {
    setRfqLoading(true);
    try {
      const res = await fetch("/api/rfq", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setRfqs(Array.isArray(data.items) ? data.items : []);
        if (data.storageMode === "redis" || data.storageMode === "memory") {
          setRfqStorageMode(data.storageMode);
        }
      }
    } catch {
      // ignore network error
    } finally {
      setRfqLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const data = await res.json();
        if (!active) return;
        setAuthConfigured(Boolean(data.configured));
        setIsLoggedIn(Boolean(data.authenticated));
        if (data.authenticated) {
          fetchServerRfqs();
        }
      } catch {
        if (active) setIsLoggedIn(false);
      } finally {
        if (active) setAuthChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Username atau password salah.");
        return;
      }
      setIsLoggedIn(true);
      setPassword("");
      fetchServerRfqs();
    } catch {
      setLoginError("Gagal menghubungi server login. Silakan coba lagi.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setIsLoggedIn(false);
    setRfqs([]);
  };

  const updateRfqStatus = async (id: string, status: RfqMessage["status"]) => {
    setRfqs((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    try {
      await fetch("/api/rfq", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
    } catch {
      // ignore
    }
  };

  const deleteRfq = async (id: string) => {
    setRfqs((prev) => prev.filter((r) => r.id !== id));
    try {
      await fetch(`/api/rfq?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    } catch {
      // ignore
    }
  };

  const openNewProduct = () => {
    setEditingProductId(null);
    setProdForm({
      name: "",
      sku: `NJA-${String(products.length + 1).padStart(3, "0")}`,
      categorySlug: categories[0]?.slug || "sistem-rem",
      brand: "OEM",
      vehicleCompat: "Isuzu Elf NKR 71",
      price: 150000,
      unit: "Pcs",
      stockStatus: "Ready Stock",
      badge: "Ready Stock",
      image: LOCAL_PRODUCT_IMAGES[0],
      description: "",
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setProdForm({
      name: p.name,
      sku: p.sku,
      categorySlug: p.categorySlug,
      brand: p.brand,
      vehicleCompat: p.vehicleCompat,
      price: p.price,
      unit: p.unit,
      stockStatus: p.stockStatus,
      badge: p.badge,
      image: p.image,
      description: p.description,
    });
    setProductModalOpen(true);
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProductId) {
      updateProduct(editingProductId, prodForm);
    } else {
      addProduct(prodForm);
    }
    setProductModalOpen(false);
  };

  const openNewCategory = () => {
    setEditingCatId(null);
    setCatForm({
      slug: "",
      name: "",
      shortName: "",
      kbliCode: "45301",
      iconName: "Package",
      description: "",
      sampleItems: "",
    });
    setCatModalOpen(true);
  };

  const openEditCategory = (c: Category) => {
    setEditingCatId(c.id);
    setCatForm({
      slug: c.slug,
      name: c.name,
      shortName: c.shortName,
      kbliCode: c.kbliCode,
      iconName: c.iconName,
      description: c.description,
      sampleItems: c.sampleItems,
    });
    setCatModalOpen(true);
  };

  const saveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      catForm.slug.trim() ||
      catForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const payload = { ...catForm, slug };
    if (editingCatId) {
      updateCategory(editingCatId, payload);
    } else {
      addCategory(payload);
    }
    setCatModalOpen(false);
  };

  if (authChecking) {
    return (
      <div className="min-h-[70vh] bg-[#F8FAFC] flex items-center justify-center px-4 py-16">
        <p className="text-sm text-slate-500 font-medium">
          Memeriksa sesi admin...
        </p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-[80vh] bg-[#F8FAFC] flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-card border border-slate-100 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-md">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-[#1A1D20]">
              Panel Admin CV Nia Jaya Abadi
            </h1>
            <p className="text-xs text-slate-500">
              Akses khusus pengelola internal. Autentikasi terproteksi server.
            </p>
          </div>

          {!authConfigured && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 leading-relaxed">
              <strong>Konfigurasi Server Belum Aktif:</strong> Tambahkan{" "}
              <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code>, dan{" "}
              <code>ADMIN_SESSION_SECRET</code> di Vercel Environment Variables
              (Type: <strong>Secret</strong>), lalu klik <strong>Redeploy</strong>.
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username admin"
                className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin"
                className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
              />
            </div>

            {loginError && (
              <p className="text-xs text-brand-red font-medium">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loginLoading || !authConfigured}
              className="w-full bg-brand-blue hover:bg-brand-blueDark disabled:opacity-60 text-white font-semibold text-sm py-3 rounded-xl shadow-sm transition"
            >
              {loginLoading ? "Memverifikasi..." : "Masuk ke Panel Admin"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    const q = searchProduct.trim().toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    );
  });

  const newRfqCount = rfqs.filter((r) => r.status === "Baru").length;

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Bar */}
      <div className="bg-brand-navy text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Dashboard • CV Nia Jaya Abadi</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">
              Manajemen Katalog, Kategori & RFQ
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={COMPANY_INFO.inaprocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blueDark text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Toko INAPROC</span>
            </a>
            <a
              href={COMPANY_INFO.spseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>SPSE INAPROC</span>
            </a>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Data Awal</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-brand-red hover:bg-red-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-5 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Package, label: "Total Produk", val: products.length, color: "text-brand-blue bg-brand-blueSoft" },
            { icon: FolderKanban, label: "Kategori Etalase", val: categories.length, color: "text-emerald-600 bg-emerald-50" },
            { icon: Inbox, label: "Pesan RFQ Masuk", val: rfqs.length, color: "text-brand-red bg-brand-redSoft" },
            { icon: FileText, label: "KBLI Resmi NIB", val: KBLI_LIST.length, color: "text-amber-600 bg-amber-50" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 shadow-card border border-slate-100 flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-[#1A1D20]">{stat.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl p-2 shadow-card border border-slate-100 inline-flex flex-wrap gap-1.5">
          {[
            { id: "produk" as TabType, label: `Produk (${products.length})`, icon: Package },
            { id: "kategori" as TabType, label: `Kategori (${categories.length})`, icon: FolderKanban },
            { id: "rfq" as TabType, label: `Pesan RFQ (${rfqs.length})`, icon: Inbox, badge: newRfqCount },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-brand-blue text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge ? (
                <span className="bg-brand-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {tab.badge} Baru
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* TAB 1: PRODUK CRUD */}
        {activeTab === "produk" && (
          <div className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchProduct}
                  onChange={(e) => setSearchProduct(e.target.value)}
                  placeholder="Cari nama produk, SKU, merek..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue"
                />
              </div>
              <button
                type="button"
                onClick={openNewProduct}
                className="inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blueDark text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Produk Baru</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 text-xs font-bold uppercase text-slate-500 border-b border-slate-100">
                    <th className="py-3.5 px-5">Produk</th>
                    <th className="py-3.5 px-4">SKU & Merek</th>
                    <th className="py-3.5 px-4">Kategori</th>
                    <th className="py-3.5 px-4">Harga</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-12 h-12 rounded-lg object-contain bg-slate-50 border border-slate-100 p-1 shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-[#1A1D20] leading-snug">
                              {p.name}
                            </p>
                            <p className="text-xs text-slate-400">
                              {p.vehicleCompat}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-mono text-xs text-slate-700">{p.sku}</p>
                        <p className="text-xs text-slate-400">{p.brand}</p>
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-slate-600">
                        {categories.find((c) => c.slug === p.categorySlug)?.shortName || p.categorySlug}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#1A1D20]">
                        {formatRupiah(p.price)}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          /{p.unit}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                            p.stockStatus === "E-Katalog"
                              ? "bg-brand-blueSoft text-brand-blue"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {p.stockStatus}
                        </span>
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditProduct(p)}
                            className="p-2 rounded-lg text-brand-blue hover:bg-brand-blueSoft transition"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            className="p-2 rounded-lg text-brand-red hover:bg-brand-redSoft transition"
                            title="Hapus"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: KATEGORI CRUD */}
        {activeTab === "kategori" && (
          <div className="bg-white rounded-3xl shadow-card border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#1A1D20]">
                  Daftar Kategori Produk & Bidang NIB
                </h2>
                <p className="text-xs text-slate-500">
                  Perubahan langsung tampil di navbar, beranda, dan filter katalog.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewCategory}
                className="inline-flex items-center gap-2 bg-brand-blue hover:bg-brand-blueDark text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Kategori</span>
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-[#1A1D20]">{cat.name}</h3>
                      <span className="text-xs font-bold text-brand-blue bg-brand-blueSoft px-2.5 py-0.5 rounded-md">
                        KBLI {cat.kbliCode}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{cat.description}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Slug: <code>{cat.slug}</code>
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditCategory(cat)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue bg-brand-blueSoft px-3.5 py-2 rounded-lg"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCategory(cat.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-red bg-brand-redSoft px-3.5 py-2 rounded-lg"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PESAN RFQ MASUK */}
        {activeTab === "rfq" && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl px-5 py-3.5 shadow-card border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-slate-600">
                Mode Penyimpanan RFQ:{" "}
                <strong
                  className={
                    rfqStorageMode === "redis"
                      ? "text-emerald-700"
                      : "text-amber-700"
                  }
                >
                  {rfqStorageMode === "redis"
                    ? "Cloud Database (Upstash Redis / Vercel KV — Permanen)"
                    : "Server Memory Sementara (Hubungkan Upstash Redis di Vercel agar permanen)"}
                </strong>
              </span>
              <button
                type="button"
                onClick={fetchServerRfqs}
                disabled={rfqLoading}
                className="text-brand-blue font-semibold hover:underline self-start sm:self-auto"
              >
                {rfqLoading ? "Memuat..." : "Muat Ulang RFQ"}
              </button>
            </div>

            {rfqs.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center shadow-card border border-slate-100 text-slate-500">
                Belum ada pesan permintaan penawaran (RFQ) asli yang masuk.
              </div>
            ) : (
              rfqs.map((rfq) => {
                const waDigits = rfq.phone.replace(/\D/g, "").replace(/^0/, "62");
                const waReply = `https://wa.me/${waDigits}?text=${encodeURIComponent(
                  `Halo ${rfq.name} (${rfq.institution}), kami dari CV Nia Jaya Abadi menindaklanjuti permintaan penawaran ${rfq.id} Anda.`
                )}`;

                return (
                  <div
                    key={rfq.id}
                    className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                            {rfq.id}
                          </span>
                          <span className="text-xs text-slate-400">
                            {rfq.createdAt}
                          </span>
                          <span className="text-xs font-semibold text-brand-blue bg-brand-blueSoft px-2.5 py-0.5 rounded-full">
                            {rfq.category}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[#1A1D20] mt-2">
                          {rfq.name} —{" "}
                          <span className="text-brand-blue">{rfq.institution}</span>
                        </h3>
                        <p className="text-xs text-slate-500">
                          WA: {rfq.phone} {rfq.email ? `• ${rfq.email}` : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={rfq.status}
                          onChange={(e) =>
                            updateRfqStatus(
                              rfq.id,
                              e.target.value as "Baru" | "Diproses" | "Selesai"
                            )
                          }
                          className={`text-xs font-bold px-3 py-2 rounded-lg border outline-none ${
                            rfq.status === "Baru"
                              ? "bg-brand-redSoft text-brand-red border-red-200"
                              : rfq.status === "Diproses"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-emerald-50 text-emerald-700 border-emerald-200"
                          }`}
                        >
                          <option value="Baru">Status: Baru</option>
                          <option value="Diproses">Status: Diproses</option>
                          <option value="Selesai">Status: Selesai</option>
                        </select>

                        <a
                          href={waReply}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 bg-brand-green hover:bg-[#16a34a] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Balas WA</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => deleteRfq(rfq.id)}
                          className="p-2 rounded-lg text-brand-red hover:bg-brand-redSoft"
                          title="Hapus RFQ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 whitespace-pre-line bg-slate-50 rounded-xl p-4">
                      {rfq.items}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* MODAL TAMBAH / EDIT PRODUK */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-[#1A1D20]">
                {editingProductId ? "Edit Produk" : "Tambah Produk Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveProduct} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    required
                    value={prodForm.name}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    SKU *
                  </label>
                  <input
                    type="text"
                    required
                    value={prodForm.sku}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, sku: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategori
                  </label>
                  <select
                    value={prodForm.categorySlug}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, categorySlug: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.shortName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Merek
                  </label>
                  <input
                    type="text"
                    required
                    value={prodForm.brand}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, brand: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status Stok
                  </label>
                  <select
                    value={prodForm.stockStatus}
                    onChange={(e) =>
                      setProdForm({
                        ...prodForm,
                        stockStatus: e.target.value as Product["stockStatus"],
                        badge:
                          e.target.value === "E-Katalog"
                            ? "E-Katalog Ready"
                            : e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Ready Stock">Ready Stock</option>
                    <option value="E-Katalog">E-Katalog</option>
                    <option value="Pre-Order">Pre-Order</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Harga (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={prodForm.price}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, price: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Satuan
                  </label>
                  <input
                    type="text"
                    required
                    value={prodForm.unit}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, unit: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Cocok untuk Mobil
                  </label>
                  <input
                    type="text"
                    required
                    value={prodForm.vehicleCompat}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, vehicleCompat: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Foto Produk (Pilih dari Stok Lokal atau URL)
                </label>
                <select
                  value={prodForm.image}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, image: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {LOCAL_PRODUCT_IMAGES.map((img) => (
                    <option key={img} value={img}>
                      {img.replace("/products/", "")}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={3}
                  value={prodForm.description}
                  onChange={(e) =>
                    setProdForm({ ...prodForm, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blueDark text-white font-semibold"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH / EDIT KATEGORI */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-[#1A1D20]">
                {editingCatId ? "Edit Kategori" : "Tambah Kategori Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveCategory} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Kategori Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm({ ...catForm, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Pendek *
                  </label>
                  <input
                    type="text"
                    required
                    value={catForm.shortName}
                    onChange={(e) =>
                      setCatForm({ ...catForm, shortName: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kode KBLI
                  </label>
                  <input
                    type="text"
                    value={catForm.kbliCode}
                    onChange={(e) =>
                      setCatForm({ ...catForm, kbliCode: e.target.value })
                    }
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deskripsi
                </label>
                <textarea
                  rows={2}
                  value={catForm.description}
                  onChange={(e) =>
                    setCatForm({ ...catForm, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contoh Item Produk
                </label>
                <input
                  type="text"
                  value={catForm.sampleItems}
                  onChange={(e) =>
                    setCatForm({ ...catForm, sampleItems: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 font-semibold text-slate-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blueDark text-white font-semibold"
                >
                  Simpan Kategori
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
