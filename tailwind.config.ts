import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        space: {
          950: "#030712",
          900: "#071329",
          800: "#0b1d3a",
          700: "#142b49"
        },
        accent: "#3b82f6"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 45px rgba(59,130,246,.22)"
      }
    }
  },
  plugins: []
};

export default config;
