/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-dark': '#0a0a0a',
        'custom-purple': '#a855f7',
        'custom-pink': '#ec4899',
      },
    },
  },
  plugins: [],
}
