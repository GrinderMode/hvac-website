import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: "#faf9f7",
          100: "#f3f1ee",
          200: "#e7e3dd"
        },
        ink: {
          950: "#0b0b0b",
          900: "#141414",
          800: "#1f1f1f"
        },
        slatewash: {
          50: "#f6f8fb",
          100: "#eef3f9",
          200: "#dbe6f2"
        },
        brand: {
          50: "#eef0f9",
          100: "#d9def2",
          200: "#b3bde6",
          300: "#8d9cd9",
          400: "#5f73c3",
          500: "#3f4aa3",
          600: "#263069",
          700: "#1f2757",
          800: "#181e44",
          900: "#101430"
        },
        accent: {
          500: "#fb7185",
          600: "#e11d48"
        }
      },
      boxShadow: {
        card: "0 16px 40px rgba(0, 0, 0, 0.08)",
        soft: "0 10px 30px rgba(0, 0, 0, 0.06)"
      },
      borderRadius: {
        xl: "16px",
        "2xl": "22px"
      }
    }
  },
  plugins: []
};

export default config;
