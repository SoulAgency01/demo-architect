import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#050505",
          light: "#1a1a1a",
        },
        amethyst: {
          DEFAULT: "#9b87f5",
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#9b87f5",
          600: "#7c3aed",
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
        },
        cornsilk: "#FFF8DC",
        "rose-ebony": "#674846",
        "lavender-blush": "#FFF0F5",
        espresso: "#2A1D1C",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
        space: ["var(--font-space)", "system-ui", "sans-serif"],
        heading: ["var(--font-space)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      easing: {
        luxury: "cubic-bezier(0.76, 0, 0.24, 1)",
      },
    },
  },
  plugins: [],
}
export default config
