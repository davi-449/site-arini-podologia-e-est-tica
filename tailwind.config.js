/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f4f6f4',
          100: '#e3e9e5',
          200: '#c7d5cd',
          300: '#a1b9ad',
          400: '#799a8b',
          500: '#5c7d6c',
          600: '#486656',
          700: '#3a5248',
          800: '#31423b',
          900: '#2a3731',
          950: '#151e1a',
        },
        nude: {
          50: '#fdfbf9',
          100: '#f9f5f0',
          200: '#f2e8de',
          300: '#e7d3c0',
          400: '#d7b599',
          500: '#c99a75',
          600: '#bb8056',
          700: '#9c6645',
          800: '#7e543a',
          900: '#674631',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
