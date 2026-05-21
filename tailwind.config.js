import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne", "system-ui", "sans-serif"],
        mono: ['"Share Tech Mono"', "monospace"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        bg: {
          primary: "var(--bg-primary)",
          surface: "var(--bg-surface)",
        },
        neon: {
          green: "var(--neon-green)",
          pink: "var(--neon-pink)",
          purple: "var(--neon-purple)",
        },
      },
      backgroundImage: {
        "gradient-heading":
          "linear-gradient(105deg, var(--neon-green), var(--neon-pink), var(--neon-purple))",
      },
      boxShadow: {
        glow: {
          green: "0 0 24px rgba(0, 255, 178, 0.35)",
          pink: "0 0 28px rgba(255, 45, 120, 0.4)",
          purple: "0 0 24px rgba(123, 94, 167, 0.35)",
        },
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "float-y": "float-y 4.2s ease-in-out infinite",
        "float-y-slow": "float-y 5.2s ease-in-out infinite",
      },
    },
  },
  plugins: [typography],
};
