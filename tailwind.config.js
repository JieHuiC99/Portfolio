/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: { 950: "#03040b", 900: "#070a18", 800: "#0d1230" },
        comet: "#5FA8D3",
        stardust: "#A8C7D9",
        nebula: "#8B5CF6",
        aurora: "#E879F9",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
        display: ["Orbitron", '"Space Grotesk"', "sans-serif"],
      },
      keyframes: {
        orbit: { to: { transform: "rotate(360deg)" } },
        "orbit-reverse": { to: { transform: "rotate(-360deg)" } },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "planet-spin": {
          to: { backgroundPosition: "calc(var(--tile) * -1) 0" },
        },
        "radar-ping": {
          "0%": { transform: "scale(0.6)", opacity: "0.8" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        orbit: "orbit 30s linear infinite",
        "orbit-reverse": "orbit-reverse 30s linear infinite",
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        "planet-spin": "planet-spin 80s linear infinite",
        "radar-ping": "radar-ping 3s ease-out infinite",
        blink: "blink 1s steps(1) infinite",
      },
    },
  },
  plugins: [],
}
