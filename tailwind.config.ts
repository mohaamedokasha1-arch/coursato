import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f2f6fc', 100: '#e3ecf8', 200: '#c6d9f0', 300: '#9bbde3', 400: '#6899d1',
          500: '#467bb8', 600: '#34619c', 700: '#2b4e7e', 800: '#1e3a63', 900: '#142744',
          950: '#0b1930',
        },
        royal: {
          50: '#eef4ff', 100: '#dbe7ff', 200: '#bfd4ff', 300: '#93b6ff', 400: '#5f8dff',
          500: '#3b66fb', 600: '#2546f0', 700: '#1d35dd', 800: '#1d2fb3', 900: '#1e2e8d',
          950: '#171f56',
        },
        sky: {
          50: '#eff9ff', 100: '#dbf2ff', 200: '#bfe9ff', 300: '#92dcff', 400: '#5dc8ff',
          500: '#36aef8', 600: '#2091e6', 700: '#1a75c4', 800: '#1c619f', 900: '#1c517e',
          950: '#15334f',
        },
        sun: {
          50: '#fffbeb', 100: '#fff4c6', 200: '#ffe988', 300: '#ffd94a', 400: '#ffc620',
          500: '#f9a306', 600: '#dd7b02', 700: '#b75606', 800: '#94430c', 900: '#7a380d',
          950: '#461c02',
        },
        coral: {
          50: '#fff4ed', 100: '#ffe5d4', 200: '#ffc7a9', 300: '#ffa171', 400: '#ff7138',
          500: '#fe4e12', 600: '#ef3308', 700: '#c62309', 800: '#9d1e10', 900: '#7e1c10',
          950: '#440a06',
        },
        grape: {
          50: '#f8f4ff', 100: '#f0e8ff', 200: '#e2d3ff', 300: '#c9abff', 400: '#a97bff',
          500: '#8b4bf8', 600: '#7c2dec', 700: '#6a1fd0', 800: '#581baa', 900: '#491a8a',
          950: '#2f0d5e',
        },
        mint: {
          50: '#effef7', 100: '#d8fbe9', 200: '#b4f5d5', 300: '#79ebb6', 400: '#3bd88f',
          500: '#16bd75', 600: '#0b9a5f', 700: '#0c7a4e', 800: '#0e6141', 900: '#0d5037',
          950: '#042d1e',
        },
        ink: {
          50: '#f7f8fa', 100: '#eef0f4', 200: '#d9dde6', 300: '#b8c0cf', 400: '#8d99af',
          500: '#6a7793', 600: '#525d78', 700: '#424a60', 800: '#333a4b', 900: '#232936',
          950: '#141821',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
        kids: ['var(--font-kids)', 'var(--font-sans)', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,39,68,.04), 0 7px 24px -6px rgba(20,39,68,.10)',
        lift: '0 2px 4px rgba(20,39,68,.05), 0 18px 40px -12px rgba(20,39,68,.18)',
        pop: '0 6px 0 0 rgba(20,39,68,.12)',
        kids: '0 6px 0 0 rgba(20,39,68,.10), 0 14px 30px -8px rgba(20,39,68,.18)',
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        bob: { '0%,100%': { transform: 'translateY(0) rotate(-2deg)' }, '50%': { transform: 'translateY(-6px) rotate(2deg)' } },
        pop: { '0%': { transform: 'scale(.85)', opacity: '0' }, '70%': { transform: 'scale(1.04)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        wiggle: { '0%,100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        confetti: { '0%': { transform: 'translateY(-10px) rotate(0)', opacity: '1' }, '100%': { transform: 'translateY(120px) rotate(540deg)', opacity: '0' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        progress: { '0%': { width: '0%' } },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        bob: 'bob 2.4s ease-in-out infinite',
        pop: 'pop .35s cubic-bezier(.22,1,.36,1) both',
        wiggle: 'wiggle .5s ease-in-out infinite',
        confetti: 'confetti 1.1s ease-in forwards',
      },
    },
  },
  plugins: [],
};
export default config;
