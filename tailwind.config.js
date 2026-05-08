/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        space: {
          950: "#040711",
          900: "#091122",
          800: "#101c35",
          700: "#152446",
        },
        neon: {
          cyan: "#72f6ff",
          blue: "#5b8cff",
          violet: "#a972ff",
          pink: "#ff7edb",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(114,246,255,0.12), 0 16px 80px rgba(31,125,255,0.18)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top, rgba(91,140,255,0.18), transparent 30%), radial-gradient(circle at 20% 20%, rgba(114,246,255,0.15), transparent 22%), radial-gradient(circle at 80% 10%, rgba(169,114,255,0.18), transparent 18%), linear-gradient(180deg, #050813 0%, #070b17 40%, #040711 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.6s ease-in-out infinite",
        drift: "drift 18s linear infinite",
        spinSlow: "spin 24s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", transform: "scale(0.98)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        drift: {
          from: { transform: "translateX(-10%)" },
          to: { transform: "translateX(10%)" },
        },
      },
    },
  },
  plugins: [],
};
