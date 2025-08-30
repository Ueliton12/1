/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gray-900': '#1a1a1a', // Cinza escuro quase preto
      },
      transformOrigin: {
        'center': 'center',
      },
      perspective: {
        '1000': '1000px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')], // Adicionado para forms melhores, opcional
};