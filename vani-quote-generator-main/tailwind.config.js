/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#77574d",
        primaryHover: "#6a4b42",
        onPrimary: "#fff6f3",
        secondary: "#6c5c51",
        onSecondary: "#fff7f4",
        secondaryContainer: "#f5ded0",
        background: "#faf9f6",
        surfaceHigh: "#e0e4de",
        surfaceMid: "#edeeea",
        surfaceLow: "#f4f4f0",
        surfaceLowest: "#ffffff",
        textPrimary: "#2f3430",
        textSecondary: "#5c605c",
        border: "#afb3ae",
        borderGhost: "rgba(175, 179, 174, 0.15)"
      },
      fontFamily: {
        display: ["Epilogue", "serif"],
        body: ["Inter", "sans-serif"]
      },
      borderRadius: {
        button: "12px",
        card: "24px",
        chip: "9999px"
      },
      boxShadow: {
        floating: "0 12px 40px rgba(47, 52, 48, 0.06)"
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease forwards'
      }
    },
  },
  plugins: [],
}
