/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#080b0f',
          800: '#0c1017',
          700: '#101520',
          600: '#161c2b',
        },
        electric: {
          DEFAULT: '#38bdf8',
          dim: 'rgba(56, 189, 248, 0.12)',
          glow: 'rgba(56, 189, 248, 0.25)',
          dark: '#0ea5e9'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
