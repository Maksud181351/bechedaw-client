/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        jade: { DEFAULT: "#0E6B5C", dark: "#0A4A40", deep: "#082F29", soft: "#E3F1EE" },
        marigold: { DEFAULT: "#F2A31B", dark: "#C98308", soft: "#FDF1D6" },
        cream: "#FAF6EE",
        ink: "#1B2B27",
        clay: "#C8502F",
      },
      fontFamily: {
        display: ["'Iowan Old Style'", "'Palatino Linotype'", "Palatino", "Georgia", "serif"],
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "'Segoe UI'", "Roboto", "'Noto Sans Bengali'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
