export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        "primary-dark": "var(--color-primary-dark)",
        secondary: "var(--color-secondary)",
        "light-blue": "var(--color-light-blue)",
        background: "var(--color-background)",
        "dark-text": "var(--color-dark-text)",
        "warm-accent": "var(--color-warm-accent)",
        highlight: "var(--color-highlight)",
      },
    },
  },
  plugins: [],
};
