import type { Config } from "tailwindcss";

/** Palet app/globals.css içindeki RGB kanal değişkenlerinden gelir.
 *  Kanal biçimi sayesinde opaklık değiştiricileri (bg-cream/45) çalışır. */
const ch = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          900: ch("green-900"),
          800: ch("green-800"),
          700: ch("green-700"),
          600: ch("green-600"),
          400: ch("green-400"),
          50: ch("green-50"),
        },
        cream: ch("cream"),
        bg: ch("bg"),
        paper: ch("paper"),
        text: ch("text"),
        muted: ch("muted"),
        "muted-strong": ch("muted-strong"),
        line: ch("line"),
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(19,34,30,0.04), 0 8px 24px rgba(19,34,30,0.05)",
        lift: "0 2px 4px rgba(19,34,30,0.05), 0 14px 36px rgba(19,34,30,0.07)",
      },
      maxWidth: {
        content: "1160px",
      },
    },
  },
  plugins: [],
};

export default config;
