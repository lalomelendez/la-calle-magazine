/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        street: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Base themes
        light: '#fafafa',
        dark: '#121212',
        // Semantic
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        muted: 'var(--color-muted)',
        // Culinary accents
        'macha-red': '#d9381e',
        'cempasuchil': '#f59e0b',
        'masa-blanca': '#fdfbf7',
        'cilantro': '#16a34a',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
