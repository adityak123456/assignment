import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)"],
        serif: ["var(--font-playfair)"], // Used for the big headings
      },
      colors: {
        brand: {
          dark: "#1F5F8B",   // The dark blue text
          light: "#E0F2FE",  // Light blue for question box & buttons
          bg: "#EAF4FC",     // Main page background
          accent: "#BAE6FD", // Hover color
        }
      },
      boxShadow: {
        'soft': '0 20px 40px -10px rgba(31, 95, 139, 0.15)', // Custom shadow
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        }
      }
    },
  },
  plugins: [],
};
export default config;