/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern Professional Industrial Palette
        // Premium Teal & Navy Blue Theme
        primary: '#0F766E',       // Deep Teal - Trust, Innovation, Precision
        'primary-dark': '#115E59', // Darker Teal
        'primary-light': '#14B8A6', // Light Teal - Modern Accent
        secondary: '#1E3A5F',     // Navy Blue - Professionalism, Reliability
        'secondary-light': '#3B82F6', // Bright Blue
        background: '#F8FAFC',    // Clean Slate - Modern, Crisp
        'card-bg': '#FFFFFF',
        border: '#E2E8F0',        // Soft Gray Border
        accent: '#F59E0B',        // Amber - Energy, Precision, Warmth
        'accent-dark': '#D97706',
        highlight: '#06B6D4',     // Cyan - Tech Forward
        'text-primary': '#0F172A', // Deep Slate - Highest Contrast
        'text-secondary': '#334155', // Slate 700 - Darker Secondary
        'text-muted': '#475569',   // Slate 600 - Readable Muted Text (formerly #94A3B8)
        // Legacy aliases for compatibility
        'industrial-orange': '#0F766E', // Mapped to Teal
        'industrial-orange-dark': '#115E59',
        'industrial-orange-light': '#14B8A6',
        'industrial-gray': '#1E3A5F', // Navy Structure
        'industrial-gray-light': '#E2E8F0', // Light Gray
      },
      textColor: {
        secondary: '#1E3A5F', // Map font colors to Navy Blue
        muted: '#475569', // Ensure muted text is Slate 600
        'gray-400': '#475569', // Override standard Tailwind gray for text only
        'gray-500': '#334155',
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'count-up': 'countUp 2s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
        'card-hover': '0 10px 25px rgba(0,0,0,0.1), 0 6px 10px rgba(0,0,0,0.08)',
        'nav': '0 1px 3px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
