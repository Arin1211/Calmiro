import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50:  "#FDFBF8",
          100: "#FAF7F2",
          200: "#F4EFE6",
          300: "#EDE8E1",
        },
        sage: {
          50:  "#EEF5EC",
          100: "#D4E3D0",
          200: "#B4C9B0",
          300: "#8FB08A",
          400: "#7A9E7E",
          500: "#62876A",
          600: "#4D6E55",
        },
        clay: {
          100: "#EDD5BC",
          200: "#DEB896",
          300: "#C49570",
          400: "#A87A56",
          500: "#8C6240",
        },
        ink: {
          50:  "#F5F3F0",
          100: "#E8E4DF",
          200: "#CFC9C2",
          300: "#9C9490",
          400: "#847D78",
          500: "#6B6560",
          600: "#524D48",
          700: "#3D3830",
          800: "#302C26",
          900: "#2A2520",
        },
        glass: "rgba(255,255,255,0.55)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        "soft":  "0 4px 24px rgba(42,37,32,0.07)",
        "card":  "0 8px 40px rgba(42,37,32,0.10), 0 1px 4px rgba(42,37,32,0.04)",
        "float": "0 20px 60px rgba(42,37,32,0.12), 0 4px 16px rgba(42,37,32,0.06)",
        "glow":  "0 0 40px rgba(122,158,126,0.18)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "gradient-warm":
          "linear-gradient(135deg, #FAF7F2 0%, #EDE8E1 50%, #D4E3D0 100%)",
        "gradient-sage":
          "linear-gradient(135deg, #D4E3D0 0%, #8FB08A 100%)",
        "gradient-ivory":
          "radial-gradient(ellipse at 60% 40%, #F4EFE6 0%, #FAF7F2 70%)",
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-mid":  "floatMid 9s ease-in-out infinite",
        "float-fast": "floatFast 5s ease-in-out infinite",
        "breathe":    "breathe 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        "spin-slow":  "spin 20s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%":       { transform: "translateY(-18px) rotate(3deg)" },
        },
        floatMid: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%":       { transform: "translateY(-12px) rotate(-2deg)" },
        },
        floatFast: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":       { transform: "translateY(-8px)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.7" },
          "50%":       { transform: "scale(1.06)", opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.5" },
          "50%":       { opacity: "1" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
