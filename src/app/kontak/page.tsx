"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Store,
  Trash2,
} from "lucide-react";
import { COMPANY_INFO, getWhatsAppUrl } from "@/data/company";
import { useStore } from "@/context/StoreContext";

export default function KontakPage() {
  const { categories, rfqDraftItems, addRfq, clearRfqDraftItems } = useStore();

  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(
    categories[0]?.name || "Sistem Rem & Hidrolik"
  );
  const [items, setItems] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (rfqDraftItems.length > 0 && !items) {
      setItems(
        `Mohon penawaran harga untuk item berikut:\n${rfqDraftItems
          .map((item, idx) => `${idx + 1}. ${item}`)
          .join("\n")}`
      );
    }
  }, [rfqDraftItems, items]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          institution,
          phone,
          email,
          category,
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Gagal mengirim permintaan penawaran.");
        return;
      }
      addRfq({
        name,
        institution,
        phone,
        email,
        category,
        items,
      });
      setSubmittedId(data.item?.id || "RFQ-OK");
      clearRfqDraftItems();
    } catch {
      setSubmitError("Terjadi gangguan koneksi. Silakan klik tombol 'Kirim via WA' di bawah.");
    } finally {
      setSubmitting(false);
    }
  };

  const buildWaMessage = () =>
    `Halo CV Nia Jaya Abadi, saya ingin mengajukan Permintaan Penawaran (RFQ):\n\nNama: ${name}\nInstansi/Perusahaan: ${institution}\nNo. WA: ${phone}\nKategori: ${category}\nDetail Kebutuhan:\n${items}`;

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Header */}
      <section className="bg-soft-blue-gradient text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 bg-white/15 px-3.5 py-1.5 rounded-full text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>KONTAK & REQUEST FOR QUOTATION (RFQ)</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Hubungi Kami & Ajukan Penawaran Harga
            </h1>
            <p className="text-blue-100 text-sm sm:text-base">
              Kirimkan daftar kebutuhan suku cadang, servis armada, atau
              pengadaan sesuai bidang NIB kami. Tim kami siap merespon cepat.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Info + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-card border border-slate-100 space-y-5">
              <h2 className="text-xl font-bold text-[#1A1D20]">
                Informasi Kantor & Toko
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-brand-blueSoft text-brand-blue flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Alamat</p>
                    <p className="font-semibold text-[#1A1D20] leading-snug">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-brand-blueSoft text-brand-blue flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Telepon / WhatsApp
                    </p>
                    <a
                      href={getWhatsAppUrl("Halo CV Nia Jaya Abadi.")}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-brand-blue hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-brand-blueSoft text-brand-blue flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-[#1A1D20] hover:text-brand-blue"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-brand-blueSoft text-brand-blue flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Jam Operasional
                    </p>
                    <p className="font-semibold text-[#1A1D20]">
                      {COMPANY_INFO.workHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-brand-redSoft text-brand-red flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 font-medium">
                      Toko Resmi E-Katalog INAPROC
                    </p>
                    <a
                      href={COMPANY_INFO.inaprocUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-red hover:underline inline-flex items-center gap-1 break-all"
                    >
                      <span>katalog.inaproc.id/nia-jaya-abadi</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <a
                  href={getWhatsAppUrl(
                    "Halo CV Nia Jaya Abadi, saya ingin konsultasi pengadaan sparepart mobil."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-sm py-3.5 rounded-xl transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat Langsung via WhatsApp</span>
                </a>
                <a
                  href={COMPANY_INFO.inaprocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-red-700 text-white font-semibold text-sm py-3.5 rounded-xl transition"
                >
                  <Store className="w-5 h-5" />
                  <span>Kunjungi Toko INAPROC</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100 h-72">
              <iframe
                title="Lokasi CV Nia Jaya Abadi"
                src={`https://maps.google.com/maps?q=${COMPANY_INFO.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Interactive RFQ Form */}
          <div id="rfq" className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-5 sm:p-8 lg:p-9 shadow-card border border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    Permintaan Penawaran Resmi
                  </span>
                  <h2 className="text-2xl font-bold text-[#1A1D20]">
                    Form Permintaan Penawaran (RFQ)
                  </h2>
                </div>
                {rfqDraftItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearRfqDraftItems();
                      setItems("");
                    }}
                    className="inline-flex items-center gap-1 text-xs text-brand-red font-semibold hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Draft ({rfqDraftItems.length})</span>
                  </button>
                )}
              </div>

              {submittedId ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-base font-bold text-emerald-900">
                        Permintaan Penawaran Berhasil Dikirim!
                      </h3>
                      <p className="text-sm text-emerald-800 mt-1">
                        Nomor Referensi Anda:{" "}
                        <strong className="font-mono">{submittedId}</strong>.
                        Data sudah tersimpan di sistem admin CV Nia Jaya Abadi.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={getWhatsAppUrl(buildWaMessage())}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Teruskan ke WhatsApp untuk Respon Instan</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedId(null);
                        setName("");
                        setInstitution("");
                        setPhone("");
                        setEmail("");
                        setItems("");
                      }}
                      className="text-sm font-semibold text-slate-600 bg-white border border-slate-200 px-5 py-2.5 rounded-xl hover:bg-slate-50"
                    >
                      Buat Permintaan Baru
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Bpk. Ahmad Fauzi"
                        className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Instansi / Perusahaan / Bengkel *
                      </label>
                      <input
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="Contoh: Dinas Lingkungan Hidup Kab. Gowa"
                        className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Nomor WhatsApp / Telepon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="08xxxxxxxxxx"
                        className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email (Opsional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="email@instansi.go.id"
                        className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Kategori Kebutuhan / Bidang NIB
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name} (KBLI {cat.kbliCode})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Daftar Suku Cadang / Detail Spesifikasi & Jumlah *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={items}
                      onChange={(e) => setItems(e.target.value)}
                      placeholder="Tuliskan nama barang, tipe mobil/truk (mis. Isuzu NKR 71 / Hino Dutro), jumlah unit, atau kebutuhan pengadaan lainnya..."
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-brand-blue focus:bg-white"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-brand-red bg-brand-redSoft px-3.5 py-2.5 rounded-xl">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blueDark disabled:opacity-60 text-white font-semibold text-sm py-3.5 px-6 rounded-xl shadow-sm transition"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitting ? "Mengirim..." : "Kirim Permintaan Penawaran"}
                      </span>
                    </button>
                    <a
                      href={getWhatsAppUrl(
                        items
                          ? buildWaMessage()
                          : "Halo CV Nia Jaya Abadi, saya ingin meminta penawaran harga."
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-[#16a34a] text-white font-semibold text-sm py-3.5 px-6 rounded-xl transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Kirim via WA</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
