/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-pink': '#E491A6',
        'brand-plum': '#845763',
        'brand-mint': '#92E4BA',
        'brand-moss': '#90C67F',
      },
    },
  },
  plugins: [],
}