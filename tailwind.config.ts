import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      colors: {
        // Warm gold palette derived from the Anand brand mark
        brand: {
          50: "#faf6ec",
          100: "#f3ead0",
          200: "#e7d5a1",
          300: "#d8bc73",
          400: "#caa551",
          500: "#b8935a", // logo gold
          600: "#9c7a42",
          700: "#7d6135",
          800: "#5e482a",
          900: "#3f301d",
        },
        cream: {
          DEFAULT: "#faf6ee",
          50: "#fdfbf5",
          100: "#faf6ee",
          200: "#f3ead8",
        },
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(0,0,0,0.12), 0 2px 6px -2px rgba(0,0,0,0.08)",
        glow: "0 0 0 4px rgba(184,147,90,0.22)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(16,185,129,0.55)" },
          "100%": { boxShadow: "0 0 0 10px rgba(16,185,129,0)" },
        },
        "marquee-up": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 220ms ease-out both",
        "pulse-ring": "pulseRing 1.8s ease-out infinite",
        "marquee-up":
          "marquee-up var(--marquee-duration, 60s) linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
