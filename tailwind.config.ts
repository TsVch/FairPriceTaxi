import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#030712",
        panel: "#07111f",
        line: "rgba(255,255,255,.10)",
        taxi: "#ff9f1c",
        amberglow: "#ffd166",
        cyanx: "#19d3ff"
      },
      boxShadow: {
        glow: "0 0 35px rgba(255,159,28,.22)",
        cyan: "0 0 28px rgba(25,211,255,.18)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)",
        radar: "radial-gradient(circle at center, rgba(25,211,255,.16), transparent 35%), radial-gradient(circle at center, rgba(255,159,28,.10), transparent 55%)"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};
export default config;
