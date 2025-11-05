/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}",],
  theme: {
    screens: {
      sm: "600px",
      md: "900px",
      lg: "1200px",
      xl: "1536px",
    },
    extend: {
      colors: {
        border: "#dee2e6",
        primary: {
          light: "#1d4675",
          main: "#003366",
          dark: "#002b58",
        },
        secondary: {
          light: "#ffe064",
          main: "#ffd700",
          dark: "#debb00",
        },
        success: {
          light: "#aee9b0",
          main: "#66bb6a",
          dark: "#66bb6a",
        },
        green1: {
          "x-light": "#74c69d",
          light: "#52b788",
          main: "#40916c",
          dark: "#2d6a4f",
          "x-dark": "#1b4332",
        },
      },
    },
  },
  plugins: [
    require('tailwindcss'),
    require('autoprefixer'),
  ],
}

