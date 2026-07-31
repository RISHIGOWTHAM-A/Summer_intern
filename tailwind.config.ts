import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "var(--void)",
          deep: "var(--void-deep)",
          raised: "var(--void-raised)",
          line: "var(--void-line)",
        },
        nebula: {
          DEFAULT: "#7C5CFF",
          soft: "#9C82FF",
          dim: "#4A3B99",
        },
        star: {
          DEFAULT: "#F0C674",
          dim: "#B99A56",
        },
        comet: {
          DEFAULT: "#3FDCC5",
          dim: "#2A9C8C",
        },
        ink: {
          DEFAULT: "var(--ink)",
          muted: "var(--ink-muted)",
          faint: "var(--ink-faint)",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "star-field": "radial-gradient(1px 1px at 20px 30px, rgba(232,233,243,0.4), transparent), radial-gradient(1px 1px at 90px 70px, rgba(232,233,243,0.3), transparent), radial-gradient(1.5px 1.5px at 150px 120px, rgba(232,233,243,0.5), transparent), radial-gradient(1px 1px at 200px 40px, rgba(232,233,243,0.3), transparent)",
        "nebula-glow": "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,92,255,0.25), transparent)",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-8px) translateX(4px)" },
          "100%": { transform: "translateY(0px) translateX(0px)" },
        },
        "orbit-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        drift: "drift 6s ease-in-out infinite",
        "orbit-slow": "orbit-spin 60s linear infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
