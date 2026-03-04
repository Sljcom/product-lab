import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FAFAF7',
          surface: '#FFFFFF',
          elevated: '#F5F4EF',
          border: '#E8E6DF',
          accent: '#C2410C',
          'accent-hover': '#EA580C',
          'accent-light': '#FFF7ED',
          text: '#1C1917',
          'text-secondary': '#78716C',
          'text-muted': '#A8A29E',
        },
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(28, 25, 23, 0.08)',
        'card-hover': '0 8px 24px rgba(28, 25, 23, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
