/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'drs-red': '#D7261E',
        'drs-red-light': '#F44336',
        'drs-orange': '#FF5722',
        'drs-gold': '#FFD700',
        'drs-gray': '#333333',
      },
      backgroundImage: {
        'gradient-drs': 'linear-gradient(135deg, #F44336 0%, #FF5722 100%)',
      }
    },
  },
  plugins: [],
}
