/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        rcf: {
          blue: "#1e3a5f",
          red: "#dc2626",
          gold: "#f59e0b",
        },
      },
    },
  },
  plugins: [],
};
