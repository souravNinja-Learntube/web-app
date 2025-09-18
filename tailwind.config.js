const defaultTheme = require('tailwindcss/defaultTheme')
const hideplugin = require('tailwind-scrollbar-hide')

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    darkMode: 'class', // or 'media' or 'class'
    extend: {
      colors: {
        midnight: '#03141D',
        cn_green: '#26CBA7',
        overview_green : '#10A756',
        pricing_blue : '#086788',
        blue: '#00C1FF',
        light_green: '#1CA571',
        secondary_background: '#2D4F71',
        'bg-13': '#4285F4'
      },
      boxShadow: {
        custom: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)'
      },
      height: {
        "80v" : "90vh",
        "90v" : "100vh",
        "100v" : "500vh"
      },
      fontSize: {
        supertiny: '.60rem',
        'pricing': '2rem'
      },
      fontFamily: {
        sans: ['Inter var', ...defaultTheme.fontFamily.sans],
        montserrat: ['Montserrat'],
        lobster: ['Lobster', 'cursive'],
      },
      keyframes: {
        loader: {
          to: {
            opacity: 0.1,
            transform: 'translate3d(0, -1rem, 0)',
          },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        landingPrimary: {
          from: {
            transform: 'rotateZ(0) translateX(5rem) translateY(5rem)',
          },
          to: {
            transform: 'rotateZ(-180deg) translateX(-5rem) translateY(-5rem)',
          },
        },
        landingSecondary: {
          from: {
            transform: 'rotateZ(180deg) translateX(-5rem) translateY(-5rem)',
          },
          to: {
            transform: 'rotateZ(0deg) translateX(5rem) translateY(5rem)',
          },
        },
        landingScale: {
          '0%, 30%, 100%': {
            transform: 'scale(1)',
          },
          '20%': {
            transform: 'scale(1.03)',
          },
        },
        pingShort: {
          '0%': {
            transform: 'scale(1)'
          },
          '100%': {
            transform: 'scale(1.04)'
          }
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
  
      },
      animation: {
        'ping-short': 'ping 0.3s ease-in-out 1',
        'ping-quiz': 'pingShort 0.1s ease-in-out 1',
        loader: 'loader 0.6s infinite alternate',
        wiggle: 'wiggle 0.5s ease-in-out infinite',
        'wiggle-short': 'wiggle 0.3s ease-in-out 4',
        'landing-primary': 'landingPrimary 7s ease-in-out infinite',
        'landing-secondary':
          'landingSecondary 7s ease-in-out infinite alternate',
        'landing-scale': 'landingScale 4s ease-in-out infinite',
        marquee: 'marquee 10s linear infinite',
      },
    },
  },
  plugins: [   require('@tailwindcss/line-clamp'), require('@tailwindcss/forms') ,require('tailwind-scrollbar-hide')],
};
