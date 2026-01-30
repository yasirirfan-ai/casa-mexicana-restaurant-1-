/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mexican-red': '#C8102E',
        'mexican-green': '#006847',
        'mexican-gold': '#CEA00F',
        'warm-cream': '#F9F1E6',
        'clay-brown': '#A0522D',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
