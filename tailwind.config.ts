import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#0D6EFD",
          blueDark: "#0E5CD6",
          blueSoft: "#EBF3FF",
          red: "#E51A2E",
          redSoft: "#FFF0F2",
          green: "#22C55E",
          navy: "#0D1B2A",
          charcoal: "#1E242B",
        },
      },
      boxShadow: {
        card: "0 4px 20px rgba(0, 0, 0, 0.06)",
        cardHover: "0 12px 32px rgba(13, 110, 253, 0.12)",
      },
      animation: {
        marquee: "marquee 35s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
