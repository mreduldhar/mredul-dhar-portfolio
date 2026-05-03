/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", "sans-serif"],
        body:    ["'Satoshi'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        ink:    "#0d0d0d",
        paper:  "#f5f0e8",
        accent: "#c8ff00",
        muted:  "#6b6b6b",
        card:   "#161616",
        border: "#262626",
      },
      animation: {
        "spin-slow":    "spin 8s linear infinite",
        float:          "float 6s ease-in-out infinite",
        "pulse-accent": "pulseAccent 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)"  },
          "50%":       { transform: "translateY(-20px)" },
        },
        pulseAccent: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(200,255,0,0.4)"  },
          "50%":       { boxShadow: "0 0 0 20px rgba(200,255,0,0)" },
        },
      },
    },
  },
  plugins: [],
}
