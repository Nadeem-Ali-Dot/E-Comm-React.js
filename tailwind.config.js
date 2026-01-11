/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: { 
   colors: {
        primary: "#3BB77E",
        primaryDark: "#29A56C",
        softBg: "#F7F8FA",
        borderLight: "#E5E7EB",
        textMuted: "#7E7E7E"
      },
      fontSize: {
        xxs: "0.65rem"
      }
    },
  },
  plugins: [],
}
