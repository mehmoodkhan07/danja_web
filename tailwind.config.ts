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
        gold: "#D4AF37",
        olive: "#556B2F",
        charcoal: "#1A1A1A",
        ivory: "#FDF5E6",
        background: {
          DEFAULT: "#080808",
        },
        foreground: {
          DEFAULT: "#FDF5E6",
        },
        primary: {
          DEFAULT: "#D4AF37",
          foreground: "#080808",
        },
        secondary: {
          DEFAULT: "#556B2F",
          foreground: "#FDF5E6",
        },
        muted: {
          DEFAULT: "#262626",
          foreground: "#A0A0A0",
        },
        accent: {
          DEFAULT: "#D4AF37",
          foreground: "#080808",
        },
        card: {
          DEFAULT: "#121212",
          foreground: "#FDF5E6",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
