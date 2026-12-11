# Website Resmi CV Nia Jaya Abadi

Website company profile, katalog suku cadang mobil & truk, legalitas 30 KBLI NIB (`0702240091428`), form Permintaan Penawaran (RFQ), serta Panel Admin untuk **CV Nia Jaya Abadi** — dibangun dengan **Next.js (App Router) + TypeScript + Tailwind CSS** dan siap deploy ke **Vercel**.

## Fitur Utama
- **Beranda (`/`)**: Desain modern terinspirasi `solusiklik.id` dengan Hero slideshow foto stok asli, KPI stats, keunggulan vendor, etalase 10 kategori, testimoni mitra, 5 pilar bidang NIB, projek pengadaan, marquee merek, dan tombol WhatsApp melayang.
- **Katalog Produk (`/produk`)**: Banner promo, filter kategori scrollable, pencarian cepat, 32+ produk suku cadang nyata dari `D:\Toko Alat Mobil`, tombol **Pilih RFQ**, dan tombol **Pesan WA**.
- **Legalitas & 30 KBLI NIB (`/layanan-nib`)**: Profil legal lengkap NIB `0702240091428` serta tabel interaktif 30 kode KBLI (Otomotif & Reparasi, Pangan & Agrokimia, IT & Software, Konstruksi, dan Alat Kesehatan/Lab).
- **Tentang Kami (`/tentang`) & Projek (`/projek`)**: Visi, misi, alur pengadaan, dan portofolio pengadaan.
- **Kontak & Form RFQ (`/kontak`)**: Form permintaan penawaran terhubung ke Panel Admin & WhatsApp `0852-4010-3030` + peta Google Maps Jl. Poros Pallangga No. 27, Kab. Gowa.
- **Panel Admin (`/admin`)**: Login default `admin` / `niajaya2024` — kelola CRUD Produk, Kategori, dan Pesan RFQ masuk.

## Menjalankan Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.

## Deploy ke Vercel
1. Push folder ini ke repository GitHub/GitLab/Bitbucket Anda.
2. Buka [vercel.com/new](https://vercel.com/new), pilih repository tersebut, lalu klik **Deploy** (Next.js terdeteksi otomatis tanpa konfigurasi tambahan).
3. Atau via CLI: `npx vercel --prod`.
