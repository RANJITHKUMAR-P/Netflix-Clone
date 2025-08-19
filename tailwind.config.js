module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#1a1a1a", // Define your dark color
        netflixRed:"#e50a14"
      },
      keyframes:{
        "slide-rtl":{
          from:{"margin-right": "-90%"},
          to:{"margin-right": "0%"}
        }
      }
    },
  },
  plugins: [require('@tailwindcss/line-clamp')],
}