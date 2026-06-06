import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bauhaus-red':    '#D02020',
        'bauhaus-blue':   '#1040C0',
        'bauhaus-yellow': '#F0C020',
        'bauhaus-black':  '#121212',
        'bauhaus-white':  '#F0F0F0',
        'bauhaus-muted':  '#E0E0E0',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'hard-sm': '3px 3px 0px 0px #121212',
        'hard-md': '6px 6px 0px 0px #121212',
        'hard-lg': '8px 8px 0px 0px #121212',
      },
    },
  },
  plugins: [],
} satisfies Config
