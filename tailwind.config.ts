import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#faf7f0",
          100: "#f2e8d5",
          200: "#e4d0b0",
          300: "#d4b888",
          400: "#c9a862",
          500: "#b8944a",
          600: "#9a7a3d",
          700: "#7d6335",
          800: "#5c4a2a",
          900: "#3d3120",
        },
      },
      fontFamily: {
        heebo: ["var(--font-heebo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
