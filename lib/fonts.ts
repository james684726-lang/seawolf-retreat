import localFont from "next/font/local";

/** Self-hosted, latin-subset variable fonts (no runtime request to Google). */
export const serif = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2", style: "normal", weight: "300 700" },
    { path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-serif-loaded",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const sans = localFont({
  src: [{ path: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", style: "normal", weight: "200 800" }],
  variable: "--font-sans-loaded",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
