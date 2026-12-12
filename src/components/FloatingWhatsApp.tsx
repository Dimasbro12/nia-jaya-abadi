"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/company";
import { trackEvent } from "@/lib/site";

export default function FloatingWhatsApp() {
  const waUrl = getWhatsAppUrl(
    "Halo CV Nia Jaya Abadi, saya tertarik dengan pengadaan suku cadang mobil / katalog produk Anda. Mohon informasinya."
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("click_whatsapp", {
          location: "floating_button",
        })
      }
      aria-label="Hubungi Kami via WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 sm:gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm p-3.5 sm:pl-4 sm:pr-5 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all group"
    >
      <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-white" />
      </span>
      <MessageCircle className="w-5 h-5 fill-white text-white" />
      <span className="hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}
