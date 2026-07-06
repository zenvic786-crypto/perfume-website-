import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0E1B16",
          panel: "#16281F",
          deep: "#0A1310",
        },
        parchment: "#EDE6D6",
        brass: {
          DEFAULT: "#B8843C",
          soft: "#D4A96A",
          dim: "#8C5A32",
        },
        sage: "#3A4A3E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      backgroundImage: {
        vignette:
          "radial-gradient(120% 120% at 50% 0%, rgba(184,132,60,0.10) 0%, rgba(14,27,22,0) 55%)",
      },
      keyframes: {
        ripple: {
          "0%": { transform: "scale(0.3)", opacity: "0.9" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        ripple1: "ripple 4.5s ease-out infinite",
        ripple2: "ripple 4.5s ease-out infinite 1.5s",
        ripple3: "ripple 4.5s ease-out infinite 3s",
        drift: "drift 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.9s ease forwards",
      },
    },
  },
  plugins: [],
};
export default config;
