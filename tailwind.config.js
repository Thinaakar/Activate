/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#6d28d9',
          dark: '#5b21b6',
          light: '#7c3aed',
        },
        accent: {
          DEFAULT: '#a78bfa',
          strong: '#8b5cf6',
          dim: 'rgba(167, 139, 250, 0.16)',
        },
        surface: {
          bg: '#101218',
          card: '#181c25',
          elevated: '#1f2430',
          border: 'rgba(255, 255, 255, 0.09)',
          fg: '#eceef3',
          muted: 'rgba(236, 238, 243, 0.62)',
          subtle: 'rgba(236, 238, 243, 0.38)',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
