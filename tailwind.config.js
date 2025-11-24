// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#12a4ff",
          600: "#0e8fe0",
          700: "#0b6fb3",
        },
      },
    },
  },
  plugins: [],
}
