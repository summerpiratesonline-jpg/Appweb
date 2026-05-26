/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#DBEAFE",
        background: "#F8FAFC",
        dark: "#0F172A",
        text: "#64748B",
      },
    },
  },

  plugins: [],
};