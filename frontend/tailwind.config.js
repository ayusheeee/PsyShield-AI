/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#020617",
          panel: "#0f172a",
          border: "#1e293b",
          glow: "#06b6d4",
          safe: "#22c55e",
          suspicious: "#f59e0b",
          high: "#ef4444",
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(6,182,212,0)" },
          "50%": { boxShadow: "0 0 20px rgba(6,182,212,0.35)" },
        },
      },
    },
  },
  plugins: [],
};
