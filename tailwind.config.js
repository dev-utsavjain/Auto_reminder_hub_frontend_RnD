/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#197fe6",
        "primary-dark": "#156cbd",
        "background-light": "#f8fafc",
        "background-dark": "#0f172a",
      },
      boxShadow: {
        soft: "0 2px 10px rgba(0,0,0,0.03)",
        card: "0 0 0 1px rgba(0,0,0,0.03), 0 2px 8px rgba(0,0,0,0.04)",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

