import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#111111",
        "bg-elevated": "#1A1918",
        "bg-card": "#201F1D",
        "bg-card-alt": "#26241F",
        border: "#37342E",
        "border-faint": "#2A2825",
        iron: "#3A3A3A",
        mud: "#5C5347",
        accent: "#D65420",
        "accent-dim": "#8A3A1C",
        "accent-faint": "rgba(214, 84, 32, 0.16)",
        ink: "#EDE7DD",
        "ink-dim": "#A79E8F",
        "ink-faint": "#6E675C",
        success: "#7CA982",
        danger: "#C1473A",
        warning: "#D6A94F",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "18px",
      },
    },
  },
  plugins: [],
};

export default config;
