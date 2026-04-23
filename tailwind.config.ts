import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          0: "#060914",
          1: "#070A1B",
          2: "#0B1026"
        },
        neon: {
          c: "#22D3EE",
          m: "#A78BFA",
          g: "#34D399",
          r: "#FB7185"
        }
      },
      boxShadow: {
        glow: "0 0 24px rgba(34, 211, 238, 0.35)",
        glowStrong: "0 0 32px rgba(34, 211, 238, 0.55)"
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(transparent 1px, rgba(6, 9, 20, 0.92) 1px), linear-gradient(to bottom, rgba(0,0,0,0.0), rgba(0,0,0,0.55))",
        "hero-grad":
          "radial-gradient(60% 60% at 50% 10%, rgba(34, 211, 238, 0.20) 0%, rgba(167, 139, 250, 0.10) 35%, rgba(6, 9, 20, 0.0) 70%), radial-gradient(40% 40% at 90% 30%, rgba(52, 211, 153, 0.12) 0%, rgba(6, 9, 20, 0.0) 65%), radial-gradient(40% 40% at 10% 50%, rgba(251, 113, 133, 0.10) 0%, rgba(6, 9, 20, 0.0) 60%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 8s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;

