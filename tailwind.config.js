/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Quicksand', 'Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        fredoka: ['Fredoka', 'ui-sans-serif', 'sans-serif'],
        baloo: ['"Baloo 2"', 'ui-sans-serif', 'sans-serif'],
        quicksand: ['Quicksand', 'ui-sans-serif', 'sans-serif'],
        chewy: ['Chewy', 'cursive'],
        sniglet: ['Sniglet', 'cursive'],
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        greatvibes: ['"Great Vibes"', 'cursive'],
        amiri: ['Amiri', 'Georgia', 'serif'],
        poppins: ['Poppins', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef7f4',
          100: '#d5ece4',
          200: '#add8cb',
          500: '#1f7a61',
          600: '#14624d',
          700: '#0f4e3e',
          800: '#0b3c30',
          900: '#062c23',
        },
      },
      boxShadow: {
        soft: '0 8px 30px rgba(15, 23, 42, 0.08)',
        canvas: '0 20px 50px rgba(15, 23, 42, 0.14)',
      },
    },
  },
  plugins: [],
};
