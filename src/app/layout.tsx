import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "CV Nia Jaya Abadi — Mitra Pengadaan Suku Cadang Mobil, Reparasi & E-Katalog LKPP",
  description:
    "CV Nia Jaya Abadi (NIB 0702240091428) adalah penyedia resmi suku cadang mobil & truk, reparasi armada, serta pengadaan E-Katalog INAPROC LKPP untuk instansi pemerintah, BUMN, dan swasta di Kabupaten Gowa & Sulawesi Selatan.",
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-[#1A1D20] min-h-screen flex flex-col">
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
