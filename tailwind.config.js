/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#1B4332', dark: '#0F2A1E', light: '#2D6A4F' },
        emerald: { DEFAULT: '#2D6A4F', light: '#40916C' },
        saffron: { DEFAULT: '#F4A100', dark: '#D98600', light: '#FFC542' },
        beige: { DEFAULT: '#F5EDE0', dark: '#EAE0CC' },
        gold: { DEFAULT: '#C9A227', light: '#E4C766' },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      animation: {
        blob: 'blob 18s infinite ease-in-out',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        premium: '0 20px 60px -15px rgba(27, 67, 50, 0.25)',
        glow: '0 0 40px rgba(244, 161, 0, 0.35)',
      },
      backgroundImage: {
        'aurora-1': 'radial-gradient(circle at 20% 20%, rgba(45,106,79,0.35), transparent 50%)',
        'aurora-2': 'radial-gradient(circle at 80% 30%, rgba(244,161,0,0.30), transparent 50%)',
        'aurora-3': 'radial-gradient(circle at 50% 80%, rgba(201,162,39,0.25), transparent 50%)',
      },
    },
  },
  plugins: [],
}
