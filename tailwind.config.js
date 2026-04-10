/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50:  "#FDFCF9",
          100: "#F7F4EF",
          200: "#EDE9E3",
          300: "#E0DBD3",
          400: "#C8C4BC",
          500: "#A8A49C",
        },
        stone: {
          warm: "#6B6860",
          muted: "#9A9690",
          dark: "#3A3836",
        },
        ink: {
          DEFAULT: "#1A1A1A",
          soft: "#2C2C2A",
          light: "#444441",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.2em",
        widest3: "0.25em",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        "draw": "draw 2s ease forwards",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        draw: {
          "0%": { strokeDashoffset: "600" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            h1: { fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif', fontWeight: 'normal' },
            h2: { fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif', fontWeight: 'normal' },
            h3: { fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif', fontWeight: 'normal' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
