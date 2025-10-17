/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "light-pink": "#FFD1DC", // Pink Muda
        "medium-pink": "#FF69B4", // Pink Fusia / Hot Pink
        "dark-pink": "#C2185B", // Pink Gelap (opsional untuk teks atau aksen)
        "white-custom": "#FFFFFF", // Putih
      },
      fontFamily: {
        display: ["Pacifico", "cursive"],
        body: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
