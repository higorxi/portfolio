import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cobalt: "#2536F0",
        ink: "#0A0D24",
        sky: "#E1E7FF",
        paper: "#F2F5FA",
        rule: "#C9D0E2",
        signal: "#FF6B2C",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
