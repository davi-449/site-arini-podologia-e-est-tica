/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f7f5',
          100: '#e5eee7',
          200: '#cdddd2',
          300: '#a7c3b2',
          400: '#7b9e87',
          500: '#5c8068',
          600: '#466551',
          700: '#3a5142',
          800: '#314237',
          900: '#29372e',
        },
        nude: {
          100: '#f5f0ec',
          200: '#ebdcd0',
          300: '#dfc4af',
          400: '#d1a88b',
          500: '#c5926f',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Outfit"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}