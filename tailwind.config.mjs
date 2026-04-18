/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:   '#29294c',
          purple: '#4f4fa3',
          coral:  '#f15162',
          orange: '#f4705a',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(125deg, #f15162 5%, #f4705a 125%)',
        'hero-gradient':  'linear-gradient(135deg, #1e1e3f 0%, #29294c 60%, #3d3d7a 100%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
