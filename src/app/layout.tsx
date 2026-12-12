import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Analytics from "@/components/Analytics";
import { COMPANY_INFO } from "@/data/company";
import { SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0D6EFD",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "CV Nia Jaya Abadi — Mitra Pengadaan Suku Cadang Mobil, Reparasi & E-Katalog LKPP",
    template: "%s | CV Nia Jaya Abadi",
  },
  description:
    "CV Nia Jaya Abadi (NIB 0702240091428) adalah penyedia resmi suku cadang mobil & truk (Isuzu Elf NKR 71, Hino Dutro, Dyna, Canter), reparasi armada, serta pengadaan E-Katalog INAPROC LKPP di Kabupaten Gowa & Sulawesi Selatan.",
  keywords: [
    "CV Nia Jaya Abadi",
    "toko sparepart mobil Gowa",
    "suku cadang truk Makassar Gowa",
    "sparepart Isuzu Elf NKR 71",
    "sparepart Hino Dutro",
    "E-Katalog INAPROC suku cadang",
    "pengadaan suku cadang instansi pemerintah Sulawesi Selatan",
    "reparasi armada dinas Gowa",
    "toko alat mobil Pallangga Gowa",
  ],
  authors: [{ name: COMPANY_INFO.name, url: SITE_URL }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    title:
      "CV Nia Jaya Abadi — Suku Cadang Mobil, Reparasi & E-Katalog INAPROC LKPP",
    description:
      "Mitra resmi pengadaan suku cadang truk & kendaraan dinas, pelumas, ban, aki, serta jasa reparasi armada di Kab. Gowa & Sulawesi Selatan. Terverifikasi OSS (NIB 0702240091428).",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CV Nia Jaya Abadi — Mitra Pengadaan Suku Cadang Mobil & E-Katalog LKPP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "CV Nia Jaya Abadi — Suku Cadang Mobil, Reparasi & E-Katalog INAPROC LKPP",
    description:
      "Penyedia resmi suku cadang mobil & truk, reparasi armada, serta pengadaan E-Katalog INAPROC LKPP di Kab. Gowa & Sulawesi Selatan.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: COMPANY_INFO.name,
  alternateName: COMPANY_INFO.shortName,
  description:
    "Penyedia resmi suku cadang mobil & truk (Isuzu Elf NKR 71, Hino Dutro, Toyota Dyna, Canter), reparasi armada, serta mitra pengadaan E-Katalog INAPROC LKPP di Kabupaten Gowa & Sulawesi Selatan.",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  telephone: `+62-${COMPANY_INFO.phone.slice(1)}`,
  email: COMPANY_INFO.email,
  taxID: COMPANY_INFO.nib,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Poros Pallangga No. 27, Desa/Kel. Mangalli, Kec. Pallangga",
    addressLocality: "Kabupaten Gowa",
    addressRegion: "Sulawesi Selatan",
    postalCode: "92161",
    addressCountry: "ID",
  },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Kabupaten Gowa" },
    { "@type": "AdministrativeArea", name: "Kota Makassar" },
    { "@type": "AdministrativeArea", name: "Sulawesi Selatan" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  sameAs: [COMPANY_INFO.inaprocUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-[#1A1D20] min-h-screen flex flex-col">
        <Analytics />
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </StoreProvider>
      </body>
    </html>
  );
}
