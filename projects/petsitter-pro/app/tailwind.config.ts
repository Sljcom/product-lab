import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#2D8C7C",
          light: "#9FD3CA",
          dark: "#1A5C52",
          50: "#F0FAF8",
          100: "#D5F0EB",
        },
        amber: {
          pro: "#E8924A",
          light: "#F9DFC4",
        },
        warm: {
          900: "#1C1A18",
          600: "#6B6560",
          400: "#9B9390",
          300: "#C4BDB8",
          200: "#E2DDD9",
          100: "#F7F4F2",
          50: "#FDFCFB",
        },
        success: "#27AE60",
        danger: "#E74C3C",
        info: "#3498DB",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 4px rgba(28,26,24,0.08), 0 0 0 1px rgba(28,26,24,0.04)",
        "card-hover": "0 4px 16px rgba(28,26,24,0.12), 0 0 0 1px rgba(28,26,24,0.06)",
        modal: "0 20px 60px rgba(28,26,24,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
