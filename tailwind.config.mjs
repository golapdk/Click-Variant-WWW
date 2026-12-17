/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:   '#29294c',
          purple: '#4f4fa3',
          coral:  '#d61f39',
          orange: '#d94527',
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
        'brand-gradient': 'linear-gradient(125deg, #d61f39 5%, #d94527 125%)',
        'hero-gradient':  'linear-gradient(135deg, #9548e5 0%, #32236b 50%, #30226b 100%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
