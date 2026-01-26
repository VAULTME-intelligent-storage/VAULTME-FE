import colors from "tailwindcss/colors";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF6B00",
          dark: "#e65a00",
          light: "#ff8533",
        },
        secondary: {
          DEFAULT: "#00BFA5",
          dark: "#00a891",
        },
        gray: {
          ...colors.slate,
        },
      },
      fontFamily: {
        sans: [
          "Public Sans",
          "Space Grotesk",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "Space Grotesk",
          "Public Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        "card-soft": "0 12px 30px rgba(15, 23, 42, 0.08)",
        "card-hover": "0 20px 45px rgba(15, 23, 42, 0.15)",
      },
    },
  },
  plugins: [],
};
