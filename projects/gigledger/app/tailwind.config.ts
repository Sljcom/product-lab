import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#3D9A73",
          light: "#A8D5BC",
          dark: "#1E5C41",
          50: "#F0F9F4",
          100: "#DCF0E6",
        },
        "amber-gig": {
          DEFAULT: "#E07B39",
          light: "#FAD5B5",
        },
        income: "#27AE60",
        expense: "#E74C3C",
        taxwarn: "#F39C12",
        gray: {
          900: "#1A1A1A",
          700: "#3D3D3D",
          500: "#6B6B6B",
          400: "#9B9B9B",
          200: "#E8E8E8",
          100: "#F5F5F5",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "24px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.08)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.12)",
        ring: "0 0 0 3px rgba(61,154,115,0.25)",
      },
      animation: {
        "pulse-amber": "pulse-amber 2s ease-in-out infinite",
        "count-up": "count-up 0.3s ease-out",
      },
      keyframes: {
        "pulse-amber": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "count-up": {
          from: { transform: "translateY(4px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
