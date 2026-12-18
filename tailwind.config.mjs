/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:   '#172554',
          purple: '#0047AB',
          coral:  '#FF7E42',
          orange: '#FFB343',
        },
        pulse: {
          ink:    '#172554',
          cobalt: '#0047AB',
          signal: '#FF7E42',
          amber:  '#FFB343',
          cyan:   '#42EAFF',
          ice:    '#F5F9FF',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(125deg, #FF7E42 5%, #FFB343 125%)',
        'hero-gradient':  'linear-gradient(135deg, #172554 0%, #123B78 55%, #0047AB 115%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
