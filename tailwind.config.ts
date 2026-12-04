import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        space: {
          950: "#090506",
          900: "#1b080a",
          800: "#321014",
          700: "#4c171c"
        },
        accent: "#ef4444"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(239,68,68,.22)"
      }
    }
  },
  plugins: []
};

export default config;
