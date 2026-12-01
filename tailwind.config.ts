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
        brand: {
          bg: "#0b1120",
          surface: "#111827",
          blue: "#00c6ff",
          green: "#00e676",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #00c6ff 0%, #00e676 100%)",
      },
      boxShadow: {
        "neon-blue": "0 0 25px rgba(0, 198, 255, 0.25)",
        "neon-green": "0 0 25px rgba(0, 230, 118, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
