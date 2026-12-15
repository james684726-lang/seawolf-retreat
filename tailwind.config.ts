import type { Config } from "tailwindcss";

/**
 * All brand values point at CSS variables defined in app/globals.css,
 * so colours can be re-tuned in ONE place without touching components.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", xl: "3rem" } },
    extend: {
      colors: {
        forest: "rgb(var(--c-forest) / <alpha-value>)",
        woodland: "rgb(var(--c-woodland) / <alpha-value>)",
        gold: "rgb(var(--c-gold) / <alpha-value>)",
        "gold-soft": "rgb(var(--c-gold-soft) / <alpha-value>)",
        cream: "rgb(var(--c-cream) / <alpha-value>)",
        ivory: "rgb(var(--c-ivory) / <alpha-value>)",
        sage: "rgb(var(--c-sage) / <alpha-value>)",
        earth: "rgb(var(--c-earth) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        moss: "rgb(var(--c-moss) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7.4vw, 7.25rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 5.2vw, 5rem)", { lineHeight: "1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 3.6vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.6rem, 2.4vw, 2.25rem)", { lineHeight: "1.1" }],
      },
      letterSpacing: { label: "0.22em" },
      maxWidth: { prose: "38rem", "8xl": "88rem" },
      transitionTimingFunction: { retreat: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        shimmer: { "0%": { transform: "translateX(-100%)" }, "100%": { transform: "translateX(100%)" } },
        drift: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(6px)" } },
      },
      animation: {
        shimmer: "shimmer 1.8s cubic-bezier(0.4,0,0.2,1) infinite",
        drift: "drift 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
