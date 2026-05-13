/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f4ecd8",
        "paper-shadow": "#e8dfc6",
        "paper-edge": "#d9cda8",
        oxblood: "#7a2828",
        "oxblood-dim": "#5a1c1c",
        navy: "#1a2b4a",
        "navy-dim": "#11203a",
        charcoal: "#2a2a2a",
        "charcoal-soft": "#3a3a3a",
        ink: "#1a1a1a",
        rust: "#8a4a2a",
      },
      fontFamily: {
        serif: ["'Crimson Pro'", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "Menlo", "monospace"],
      },
      letterSpacing: {
        widest: "0.25em",
      },
      boxShadow: {
        document: "0 1px 0 rgba(0,0,0,0.06), 0 12px 24px -16px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
