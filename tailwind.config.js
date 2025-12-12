/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hastings: {
          primary: "#2563EB",
          secondary: "#DC2626",
          dark: "#041938",
          light: "#F1F5F9",
          text: {
            primary: "#ffffff",
            secondary: "#dfe5ee",
            muted: "#859bb9",
          },
        },
      },
    },
  },
  plugins: [],
};
