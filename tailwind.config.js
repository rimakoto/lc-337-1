/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        forest: {
          50: "#f1f6f4",
          100: "#dce9e4",
          200: "#b9d3ca",
          300: "#8eb5a8",
          400: "#5f8e7e",
          500: "#3f6d5f",
          600: "#2d564a",
          700: "#24453c",
          800: "#1e3831",
          900: "#1a4d3e",
          950: "#0d2821",
        },
        gold: {
          50: "#fdf8f3",
          100: "#faefe2",
          200: "#f4dcc1",
          300: "#ebc497",
          400: "#e0a574",
          500: "#d4a574",
          600: "#c28a5a",
          700: "#a36f48",
          800: "#85593f",
          900: "#6c4935",
        },
        coral: {
          50: "#fdf3f2",
          100: "#fbe4e2",
          200: "#f8cdc9",
          300: "#f2a8a2",
          400: "#e87a7a",
          500: "#e07a7a",
          600: "#cc5a5a",
          700: "#ab4444",
          800: "#8e3b3b",
          900: "#763535",
        },
        cream: {
          50: "#fefdf9",
          100: "#fcf9f0",
          200: "#f8f2e2",
          300: "#f2e7cc",
          400: "#e9d8aa",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Source Sans Pro", "system-ui", "sans-serif"],
      },
      animation: {
        "shake": "shake 0.6s cubic-bezier(.36,.07,.19,.97) both",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translateX(-1px) rotate(-1deg)" },
          "20%, 80%": { transform: "translateX(2px) rotate(2deg)" },
          "30%, 50%, 70%": { transform: "translateX(-6px) rotate(-2deg)" },
          "40%, 60%": { transform: "translateX(6px) rotate(2deg)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
      boxShadow: {
        "card": "0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)",
        "card-hover": "0 35px 60px -15px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(0, 0, 0, 0.05)",
        "button": "0 4px 14px 0 rgba(26, 77, 62, 0.25)",
        "button-hover": "0 6px 20px 0 rgba(26, 77, 62, 0.35)",
      },
    },
  },
  plugins: [],
};
