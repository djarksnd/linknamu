import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#2f8f4e",
          light: "#5cc27f",
        },
      },
    },
  },
  plugins: [],
};

export default config;
