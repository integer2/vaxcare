/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./modules/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      fontSize: {
        "56px": "56px",
        "48px": "48px",
        "40px": "40px",
        "32px": "32px",
        "24px": "24px",
        "20px": "20px",
        "18px": "18px",
        "16px": "16px",
        "14px": "14px",
        "12px": "12px",
        "10px": "10px",
      },
      colors: {
        light: {
          1: "#FFFFFF",
        },
        gray: {
          1: "#4A4A4A",
          2: "#A6A6A6",
          3: "#BFBFBF",
          4: "#CCCCCC",
          5: "#E5E5E5",
          6: "#F4F4F4",
          7: "#828282",
          8: "#FAFAFA",
        },
        dark: {
          1: "#000000",
          2: "#181818",
          3: "#262626",
          4: "#333333",
          5: "#00000059",
          6: "#00000033",
          7: "#0000000D",
        },
        blue: {
          1: "#0A0350",
          2: "#011F50",
          3: "#20B3D0",
          4: "#89E9FF",
        },
        red: {
          1: "#CC4747",
          2: "#D94C4C",
          3: "#F25555",
          4: "rgba(242, 85, 85, 0.6)",
          5: "rgba(242, 85, 85, 0.2)",
        },
        multiplayer: {
          blue: "#007AFF",
          green: "#34C759",
          purple: "#5E5CE6",
          orange: "#FF9500",
          pink: "#EC407A",
          red: "#EB5757",
          cerulen: "#36BAF5",
          gray: "#607D8B",
          turqoise: "#2EC3C2",
          lavender: "#AF52DE",
        },
      },
    },
  },
  plugins: [],
};
