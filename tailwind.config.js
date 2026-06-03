// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--color-primary)",
          accent: "var(--color-accent)",
          cream: "var(--color-cream)",
          soft: "var(--color-soft)",
          white: "#FFFFFF",
          text: "var(--color-text)",
        },
      },
    },
  },
  plugins: []
}