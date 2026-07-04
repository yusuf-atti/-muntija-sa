import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf5f7',
          100: '#fbe7ee',
          200: '#f6d0dc',
          300: '#e9a9bb',
          400: '#d97a99',
          500: '#c85b7e',
          600: '#a94465',
          700: '#84384f',
          800: '#612c3b',
          900: '#3e1f28',
        },
        gold: '#d4a373',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  plugins: [],
} satisfies Config;
