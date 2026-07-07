module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],

  theme: {
    extend: {
      fontFamily: {
        regular: ["Inter_Regular"],
        medium: ["Inter_Medium"],
        semibold: ["Inter_SemiBold"],
        bold: ["Inter_Bold"],
        extrabold: ["Inter_ExtraBold"],
      },
      colors: {
        background: "#09090B",
        surface: "#18181B",
        card: "#27272A",

        primary: "#6366F1",
        primaryDark: "#4F46E5",
        secondary: "#8B5CF6",

        textPrimary: "#FFFFFF",
        textSecondary: "#A1A1AA",
        border: "#27272A",

        success: "#22C55E",
        error: "#EF4444",
      },
    },
  },

  plugins: [],
};