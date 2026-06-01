module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,html}"
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float-clouds': 'float-clouds 6s ease-in-out infinite',
        'fall-rain': 'fall-rain linear infinite',
        'fall-snow': 'fall-snow linear infinite',
        'twinkle': 'twinkle 3s infinite'
      },
      keyframes: {
        'float-clouds': {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(20px)' }
        },
        'fall-rain': {
          '0%': { opacity: '1', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(300px)' }
        },
        'fall-snow': {
          '0%': { opacity: '1', transform: 'translateY(0) translateX(0)' },
          '100%': { opacity: '0', transform: 'translateY(100vh) translateX(100px)' }
        },
        'twinkle': {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' }
        }
      }
    }
  },
  plugins: []
}
