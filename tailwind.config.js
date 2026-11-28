/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0b1c14',
          900: '#11291d',
          DEFAULT: '#173D2B', // Deep Forest Green
          800: '#1e4d37',
          700: '#276246',
        },
        agri: {
          DEFAULT: '#386B45', // Agricultural Green
          hover: '#2f5b3a',
          light: '#e9f0eb',
          tint: '#f0f5f1',
        },
        gold: {
          DEFAULT: '#B69A64', // Champagne Gold
          light: '#d2bc90',
          dark: '#937845',
          subtle: '#f5efe3',
          border: 'rgba(182, 154, 100, 0.35)',
        },
        ivory: {
          DEFAULT: '#F6F5EF', // Warm Ivory
          light: '#fbfaf7',
          dark: '#eae8dd',
        },
        charcoal: {
          DEFAULT: '#242824', // Charcoal
          muted: '#525b52',
          light: '#798479',
          border: '#e2e5e1',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Inter"', '"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'corporate': '0 4px 20px -2px rgba(23, 61, 43, 0.08), 0 2px 6px -1px rgba(23, 61, 43, 0.04)',
        'corporate-lg': '0 12px 36px -4px rgba(23, 61, 43, 0.12), 0 4px 12px -2px rgba(23, 61, 43, 0.06)',
        'gold-glow': '0 0 25px -5px rgba(182, 154, 100, 0.25)',
      }
    },
  },
  plugins: [],
}
