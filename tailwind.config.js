/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
        script: ['Norican', 'cursive'], // títulos
      },
      colors: {
        // Paleta tomada del diseño de Salupi
        salupi: {
          bg: '#fef4f2',
          card: '#fffdfc',
          accent: '#f9bdc6',
          accentDark: '#d6617e',
          berry: '#b04c67',
          olive: '#5f642e',
          sage: '#e3dcc4',
          brown: '#4a2620',
        },
      },
    },
  },
  plugins: [],
}
