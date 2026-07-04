import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050914",
        panel: "#0a1124",
        cyan: "#33e6ff",
        electric: "#2f7bff",
        mint: "#5df5c7"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(51, 230, 255, 0.18)",
        card: "0 24px 80px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(51,230,255,.075) 1px, transparent 1px), linear-gradient(90deg, rgba(51,230,255,.075) 1px, transparent 1px)",
        "nox-gradient": "linear-gradient(135deg, #33e6ff 0%, #2f7bff 46%, #5df5c7 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        scan: "scan 5s linear infinite",
        "fade-up": "fadeUp .7s ease both"
      }
    }
  },
  plugins: []
};

export default config;
