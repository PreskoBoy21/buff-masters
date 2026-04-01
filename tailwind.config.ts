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
        lime: "#C8FF00",
        dark: "#0A0A0A",
        card: "#1A1A1A",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "grid-lime":
          "linear-gradient(to right, rgba(200,255,0,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,255,0,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
