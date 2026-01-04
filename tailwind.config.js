/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'skeleton': 'skeleton 1.5s ease-in-out infinite',
        'skeleton-wave': 'skeletonWave 2s linear infinite',
        'skeleton-pulse': 'skeletonPulse 1.2s ease-in-out infinite',
        'skeleton-shimmer': 'skeletonShimmer 2.5s linear infinite',
        'skeleton-fade': 'skeletonFade 1.8s ease-in-out infinite',
        'skeleton-bounce': 'skeletonBounce 1.4s ease-in-out infinite',
      },
      keyframes: {
        skeleton: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        skeletonWave: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        skeletonPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        skeletonShimmer: {
          '0%': { backgroundPosition: '-200px 0' },
          '100%': { backgroundPosition: 'calc(200px + 100%) 0' },
        },
        skeletonFade: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '0.8' },
        },
        skeletonBounce: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.05)', opacity: '0.8' },
        }
      },
      backgroundImage: {
        'skeleton-shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
      }
    },
  },
  plugins: [],
}

