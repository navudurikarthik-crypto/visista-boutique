import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#FBF6EF",
          light: "#FEFCF9",
          dark: "#F3E9DD",
        },
        lavender: {
          50: "#FAF5FD",
          100: "#F2E6FA",
          200: "#E6D2F5",
          300: "#D5B4EC",
          400: "#BE8FDE",
          500: "#A56FCB",
          600: "#8A54AF",
        },
        plum: {
          DEFAULT: "#4A1D63",
          light: "#6B2C8F",
          dark: "#341146",
          950: "#2A0E3A",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E0C158",
          dark: "#A6821B",
        },
        ink: "#2B1B33",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(74, 29, 99, 0.08)",
        card: "0 8px 30px -8px rgba(74, 29, 99, 0.15)",
        lifted: "0 20px 40px -12px rgba(74, 29, 99, 0.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(120deg, #F2E6FA 0%, #FBF6EF 45%, #FDF0E6 100%)",
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
