import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#0f0f11",
          1: "#1a1a1f",
          2: "#242429",
          3: "#2e2e35",
        },
        border: "#3a3a42",
        priority: {
          high: "#ef4444",
          medium: "#f59e0b",
          low: "#3b82f6",
        },
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};

export default config;
