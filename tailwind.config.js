module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
        colors: {
        black: "#000000",
        white: "#FFFFFF",
        gray: {
          100: "#F5F5F5",
          200: "#EEEEEE",
          300: "#E0E0E0",
          500: "#999999",
          700: "#333333",
          900: "#111111",
        },
        red: {
          500: "#EF4444",   // rouge standard (cœur rempli)
          600: "#DC2626",   // rouge plus foncé au hover
          100: "#FEE2E2",   // fond très clair quand liké
        }
      }
    },
  },
  plugins: [],
}