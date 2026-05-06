/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        niautis: {
          dark: "#202940",
          brown: "#4B4038",
          sand: "#9A8678",
          skin: "#CAAA98",
        },
      },
    },
  },

  plugins: [],
};