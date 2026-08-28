/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FBF7F0",
          100: "#F5EDDF",
          200: "#E8D8C0",
          300: "#D9C2A0",
          400: "#C7A87D",
          500: "#B88F5E",
          600: "#A07449",
          700: "#835B3A",
          800: "#5E4128",
          900: "#3D2A1A",
        },
        teal: {
          50: "#EFFAF8",
          100: "#D2F2EE",
          200: "#A6E5DE",
          300: "#6FD3CB",
          400: "#3FB8B0",
          500: "#279D94",
          600: "#1B7D75",
          700: "#18635D",
          800: "#154E4A",
          900: "#123E3B",
        },
        terracotta: {
          50: "#FBF3F0",
          100: "#F5E1DA",
          200: "#E8C2B5",
          300: "#D79A87",
          400: "#C77058",
          500: "#B4502F",
          600: "#9A3D22",
          700: "#7C301B",
          800: "#5E2517",
          900: "#3F1A10",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "scale-in": "scaleIn 0.3s ease-out forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        slideUp: {
          "0%": { transform: "translateY(100%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
