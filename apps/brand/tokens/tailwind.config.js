/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        broadsage: {
          crimson: '#E11D48',
          'crimson-hover': '#BE123C',
          'crimson-soft': '#FB7185',
          nocturne: '#19122F',
          'nocturne-border': '#2A204C',
          charcoal: '#151515',
          surface: '#1C1C21',
          white: '#FFFFFF',
          alabaster: '#FAFAFA',
          slate: '#A1A1AA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
};
