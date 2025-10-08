/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      gridTemplateColumns: {
        "dashboard-mobile": "repeat(1, minmax(0, 1fr))",
        "dashboard-tablet": "repeat(2, minmax(0, 1fr))",
        "dashboard-desktop": "repeat(4, minmax(0, 1fr))",
      },
    },
  },
  plugins: [],
}
