/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Lemonada', 'sans-serif'],
        playfair: ['"Playfair Display"', 'Lemonada', 'serif'],
        lemonada: ['Lemonada', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}