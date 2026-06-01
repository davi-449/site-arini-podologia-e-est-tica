/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        arini: {
          nude: '#C2A894',
          nudedark: '#A98F7A',
          sage: '#8B9A86',
          sagedark: '#74836F',
          dark: '#2D332A',
          light: '#F9F9F8',
          cream: '#EFEAE4'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(194, 168, 148, 0.15)',
        'glass-hover': '0 12px 40px 0 rgba(194, 168, 148, 0.25)',
      }
    },
  },
  plugins: [],
}
