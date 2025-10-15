/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'isuzu-red': '#D71920',
        'isuzu-red-dark': '#B5151B',
        'isuzu-red-bright': '#F03A3E',
        'isuzu-bg': '#0B0D10',
        'isuzu-surface': '#161A1F',
        'isuzu-border': '#2A2F36',
        'isuzu-text': '#F5F7FA',
        'isuzu-muted': '#9CA3AF',
        'isuzu-dark': '#1F2937',
      },
    },
  },
  plugins: [],
}
