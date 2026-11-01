import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        foreground: "#F4F4F5",
        surface: {
          DEFAULT: "#171717",
          hover: "#222222",
          border: "#262626",
          light: "#F4F4F5",
        },
        manifesto: {
          DEFAULT: "#DC2626",
          hover: "#B91C1C",
          dark: "#991B1B",
          glow: "rgba(220, 38, 38, 0.25)",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "var(--font-oswald)",
          "var(--font-inter)",
          "Impact",
          "Arial Black",
          "sans-serif",
        ],
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};
export default config;

