/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        secondary: ['Lora', 'Georgia', 'serif'],
        script: ['Dancing Script', 'Brush Script MT', 'Segoe Script', 'cursive'],
      },
      colors: {
        // Paleta Salupi 2026 (valores ligados a tokens CSS):
        // Crema #F6EBE1 · Rosa claro #F1C7C3 · Rosa palo #DCA49F · Salvia #C2CBAD
        // Lavanda #D1C5D9 · Taupe #B89981 · Chocolate #6D4334. NO reintroducir paleta vieja.
        salupi: {
          // valores ligados a tokens CSS → soportan tema claro/oscuro (.dark)
          bg: 'rgb(var(--bg-rgb) / <alpha-value>)',
          card: 'rgb(var(--card-rgb) / <alpha-value>)',
          accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
          accentDark: 'rgb(var(--accent-2-rgb) / <alpha-value>)',
          sage: 'rgb(var(--sage-rgb) / <alpha-value>)',
          lavender: 'rgb(var(--lavender-rgb) / <alpha-value>)',
          beige: 'rgb(var(--beige-rgb) / <alpha-value>)',
          brown: 'rgb(var(--brown-rgb) / <alpha-value>)',
          berry: 'rgb(var(--berry-rgb) / <alpha-value>)',
          olive: 'rgb(var(--olive-rgb) / <alpha-value>)',
        },
        // tokens de diseño
        borderRadius: {
          sm: 'var(--radius-sm)',
          DEFAULT: 'var(--radius)',
          lg: 'var(--radius-lg)',
          full: 'var(--radius-full)',
        },
        boxShadow: {
          sm: 'var(--shadow-sm)',
          DEFAULT: 'var(--shadow)',
          lg: 'var(--shadow-lg)',
          none: 'none',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
}
