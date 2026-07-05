import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#081A27',
          900: '#0F2538'
        },
        gold: '#D4AF37'
      },
      boxShadow: {
        glow: '0 24px 80px rgba(212, 175, 55, 0.15)',
        luxury: '0 20px 60px rgba(0, 0, 0, 0.28)'
      },
      backgroundImage: {
        'luxury-radial': 'radial-gradient(circle at top, rgba(212,175,55,0.18), transparent 40%), radial-gradient(circle at bottom right, rgba(15,37,56,0.82), transparent 35%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 10s linear infinite',
        marquee: 'marquee 30s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
