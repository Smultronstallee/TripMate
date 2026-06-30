/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        fontFamily: {
              sans: ['Plus Jakarta Sans', 'sans-serif'],
        },

        borderRadius: {
          xl: '0.75rem', // Sửa 'x1' thành 'xl' cho đúng chuẩn
          '2xl': '1rem', // Sửa 'x2' thành '2xl'
          '3xl': '1.5rem', // Sửa 'x3' thành '3xl'
        },

        boxShadow: {
          'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
          'button': '0 2px 4px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.1)',
        },
        animation: {
          'infinite-scroll': 'infinite-scroll 40s linear infinite',
          'infinite-scroll': 'infinite-scroll 25s linear infinite',
        },
        keyframes: {
          'infinite-scroll': {
            '0%': { transform: 'translateX(0)' },
            '100%': { transform: 'translateX(-50%)' },
          }
        },
    },
    colors: {
        'primary': {
          DEFAULT: '#F59254',
          '100': '#FFEFE5',
        },
        'secondary': '#97480E',
        'accent': '#32CD32',
        
        'background': '#F3F4F6',
        'surface': '#FFFFFF',

        'border': '#FFF2E0',
        'border-button': '#4A6631',
        'button': '#4A6631',

        'text-primary': '#261901', 
        'text-secondary': '#55433A', 
        'text-accent': '#BCCBB2',
        'text-white': '#FFFFFF',

        'button-text': '#4A6631',

        'success': '#4A6631',
        'error': '#EF4444',
        'warning': '#F59E0B',
        'info': '#5CB3BE',
        'danger': '#DC2626',

        // Thêm các màu mặc định để không bị mất
        transparent: 'transparent',
        current: 'currentColor',
        black: '#000',
        white: '#fff',
        gray: { 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827' }
    },
  },
  plugins: [
    require('@savvywombat/tailwindcss-grid-areas'),
    require('@tailwindcss/line-clamp'),
  ],
}
