import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        emeraldDeep: '#002b18',
        metallicGold: '#c5a059',
        nightBlack: '#010504'
      },
      fontFamily: {
        serifDisplay: ['"Cormorant Garamond"', 'serif'],
        sansAdmin: ['"Inter"', 'sans-serif']
      },
      letterSpacing: {
        ultraTight: '-0.08em'
      },
      boxShadow: {
        glow: '0 0 40px rgba(197,160,89,0.35)',
        emerald: '0 0 24px rgba(0, 168, 107, 0.45)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
};

export default config;
