/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        radar: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#d1d5db',
            a: { color: '#4ade80', textDecoration: 'underline' },
            strong: { color: '#f9fafb' },
            h1: { color: '#f9fafb' },
            h2: { color: '#f9fafb' },
            h3: { color: '#f9fafb' },
            h4: { color: '#f9fafb' },
            code: { color: '#4ade80', backgroundColor: '#1f2937', padding: '2px 6px', borderRadius: '4px', fontWeight: '400' },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: { backgroundColor: '#111827', border: '1px solid #374151' },
            th: { color: '#f9fafb' },
            td: { color: '#d1d5db' },
            thead: { borderBottomColor: '#374151' },
            'tbody tr': { borderBottomColor: '#1f2937' },
            blockquote: { color: '#9ca3af', borderLeftColor: '#4ade80' },
            hr: { borderColor: '#374151' },
            li: { color: '#d1d5db' },
            'li::marker': { color: '#4ade80' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
