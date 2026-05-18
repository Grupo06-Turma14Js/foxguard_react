/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        foxDark: "#050A14",
        foxNavy: "#0A0E27",
        foxCard: "#0F172A",
        foxCyan: "#00F0FF",
        foxPurple: "#BC13FE",
        foxBlue: "#0066FF",
        foxAccent: "#7C3AED",
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}