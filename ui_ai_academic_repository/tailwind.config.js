/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Academic Primary Colors
        primary: {
          DEFAULT: '#1F3A5F',
          hover: '#162E4A',
          light: '#E7EEF6',
          dark: '#8BB4E8', // For dark mode
        },
        // Accent Colors
        accent: {
          DEFAULT: '#3A3F9E',
          light: '#EEF0FF',
          dark: '#A5B4FC', // For dark mode
        },
        // Light Mode Neutrals
        bg: {
          light: '#FAFAFA',
          dark: '#0F172A',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#111827',
        },
        border: {
          light: '#E5E7EB',
          dark: '#1F2937',
        },
        text: {
          primary: {
            light: '#111827',
            dark: '#E5E7EB',
          },
          secondary: {
            light: '#4B5563',
            dark: '#9CA3AF',
          },
          muted: {
            light: '#6B7280',
            dark: '#6B7280',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Source Serif 4', 'serif'],
      },
      fontSize: {
        'page-title': '30px',
        'section': '22px',
        'body': '16.5px',
        'abstract': '17px',
        'metadata': '14px',
        'citation': '13px',
      },
      maxWidth: {
        'academic': '1200px',
      },
      lineHeight: {
        'academic': '1.65',
      },
    },
  },
  plugins: [],
}

