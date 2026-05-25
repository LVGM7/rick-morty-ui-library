/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './projects/demo-app/src/**/*.{html,ts}',
    './projects/ui-lib/src/**/*.{html,ts}'
  ],

  theme: {
    extend: {
      colors: {
        portal: '#22c55e',
        darkbg: '#020617'
      }
    }
  },

  plugins: []
};