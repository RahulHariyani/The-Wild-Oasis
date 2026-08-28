/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        accent: {
          50: "#fbf7f0",
          100: "#f5ecd9",
          200: "#e9d5ac",
          300: "#dcbb7f",
          400: "#cfa053",
          500: "#c69963",
          600: "#a97c3f",
          700: "#835f30",
          800: "#5c4322",
          900: "#3a2a15",
        },
      },
    },
  },
  plugins: [],
};
