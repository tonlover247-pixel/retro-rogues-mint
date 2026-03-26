import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: "#FFD700",
        "gold-dim": "#C9A84C",
        "gold-dark": "#8B6914",
        "bg-primary": "#0a0a0a",
        "bg-secondary": "#111111",
        "bg-card": "#161616",
        "bg-card-hover": "#1c1c1c",
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        pixel: "4px 4px 0px #FFD700",
        "pixel-sm": "2px 2px 0px #FFD700",
        "pixel-black": "4px 4px 0px #000000",
        "pixel-black-sm": "2px 2px 0px #000000",
        "gold-glow": "0 0 20px rgba(255, 215, 0, 0.4), 0 0 60px rgba(255, 215, 0, 0.15)",
        "gold-glow-lg": "0 0 40px rgba(255, 215, 0, 0.6), 0 0 80px rgba(255, 215, 0, 0.2)",
      },
      animation: {
        "pulse-gold": "pulseGold 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
        "scanline": "scanline 8s linear infinite",
        "flicker": "flicker 0.15s infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "pixel-fade-in": "pixelFadeIn 0.6s steps(6) forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
        "marquee": "marquee 20s linear infinite",
      },
      keyframes: {
        pulseGold: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.95" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 215, 0, 0.4), 0 0 60px rgba(255, 215, 0, 0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(255, 215, 0, 0.7), 0 0 100px rgba(255, 215, 0, 0.3)" },
        },
        pixelFadeIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "pixel-grid": "linear-gradient(rgba(255,215,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,0.03) 1px, transparent 1px)",
        "gold-gradient": "linear-gradient(135deg, #FFD700 0%, #C9A84C 50%, #8B6914 100%)",
        "dark-gradient": "linear-gradient(180deg, #0a0a0a 0%, #111111 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
