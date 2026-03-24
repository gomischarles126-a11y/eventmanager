/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0effe',
          100: '#e4e2fd',
          200: '#cdc9fb',
          300: '#aca5f8',
          400: '#8b7ff3',
          500: '#6C63FF',
          600: '#5549e8',
          700: '#4739cc',
          800: '#3b30a6',
          900: '#322c84',
        },
        accent: {
          400: '#ff8fa3',
          500: '#FF6584',
          600: '#e5496a',
          700: '#c43358',
        },
        night: {
          700: '#1e1c2e',
          800: '#141221',
          900: '#0d0b18',
        },
      },
      fontFamily: {
        display: ['"Clash Display"', '"Syne"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      boxShadow: {
        'soft':       '0 2px 16px rgba(0,0,0,0.06)',
        'card':       '0 4px 24px rgba(0,0,0,0.07)',
        'card-hover': '0 12px 40px rgba(108,99,255,0.18)',
        'glow':       '0 0 32px rgba(108,99,255,0.35)',
        'glow-sm':    '0 0 16px rgba(108,99,255,0.25)',
        'accent':     '0 8px 24px rgba(255,101,132,0.30)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6C63FF 0%, #8b7ff3 100%)',
        'gradient-accent':  'linear-gradient(135deg, #FF6584 0%, #ff8fa3 100%)',
        'gradient-dark':    'linear-gradient(160deg, rgba(108,99,255,0.8) 0%, rgba(13,11,24,0.95) 100%)',
        'gradient-hero':    'radial-gradient(ellipse 100% 80% at 70% -10%, rgba(108,99,255,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 0% 90%, rgba(255,101,132,0.09) 0%, transparent 50%)',
        'gradient-mesh':    'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
      },
      animation: {
        'fade-up':     'fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in':     'fadeIn 0.3s ease both',
        'scale-in':    'scaleIn 0.4s cubic-bezier(0.22,1,0.36,1) both',
        'slide-right': 'slideRight 0.35s cubic-bezier(0.22,1,0.36,1) both',
        'float':       'float 6s ease-in-out infinite',
        'pulse-slow':  'pulse 4s ease-in-out infinite',
        'spin-slow':   'spin 8s linear infinite',
      },
      keyframes: {
        fadeUp:     { from:{ opacity:'0', transform:'translateY(24px)' }, to:{ opacity:'1', transform:'translateY(0)' } },
        fadeIn:     { from:{ opacity:'0' }, to:{ opacity:'1' } },
        scaleIn:    { from:{ opacity:'0', transform:'scale(0.93)' }, to:{ opacity:'1', transform:'scale(1)' } },
        slideRight: { from:{ opacity:'0', transform:'translateX(-24px)' }, to:{ opacity:'1', transform:'translateX(0)' } },
        float:      { '0%,100%':{ transform:'translateY(0)' }, '50%':{ transform:'translateY(-12px)' } },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
