import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // OnRounds brand palette
        primary: {
          DEFAULT: "#8E44AD",
          hover: "#B76AC8",
          light: "#CE93D8",
          foreground: "#FFFFFF",
        },
        brand: {
          violet: "#CE93D8",
          "violet-deep": "#B76AC8",
          plum: "#8E44AD",
        },
        background: {
          DEFAULT: "#FBF7FD",
          section: "#F8F0FB",
          card: "#FFFFFF",
          secondary: "#F3F4F6",
        },
        border: {
          DEFAULT: "#E5E7EB",
        },
        text: {
          primary: "#1F2937",
          secondary: "#6B7280",
          light: "#9CA3AF",
        },
        success: {
          DEFAULT: "#6FCF97",
          background: "#E9F8EF",
        },
        warning: {
          DEFAULT: "#F2C94C",
          background: "#FFF7D6",
        },
        error: {
          DEFAULT: "#EB5757",
          background: "#FDECEC",
        },
      },
      borderRadius: {
        card: "16px",
        input: "10px",
        button: "10px",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
