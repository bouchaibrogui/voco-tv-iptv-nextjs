import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Violet + coral theme for VocoTV IPTV, orange #ffa51f accents.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#f5f3ff',
        brand: { DEFAULT: '#7c3aed', light: '#a78bfa', dark: '#5b21b6' },
        violet: { DEFAULT: '#7c3aed', light: '#a78bfa', pale: '#ede9fe', dark: '#5b21b6' },
        coral: { DEFAULT: '#ff6b5e', light: '#ff8a7d', dark: '#e14b3f' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
