import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#253238",
        muted: "#63747b",
        paper: "#fffdf8",
        soft: "#f4fbf8",
        mint: "#88d8c0",
        "mint-dark": "#1c8f7a",
        coral: "#ff7b72",
        "coral-dark": "#d94f49",
        sun: "#ffc857",
        sky: "#a9d8ff"
      },
      boxShadow: {
        soft: "0 18px 44px rgba(34, 54, 61, 0.13)",
        button: "0 12px 26px rgba(255, 123, 114, 0.26)"
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Microsoft YaHei",
          "sans-serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
