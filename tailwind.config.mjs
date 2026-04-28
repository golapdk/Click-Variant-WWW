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
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(125deg, #d61f39 5%, #d94527 125%)',
        'hero-gradient':  'linear-gradient(135deg, #0d0c2b 0%, #1e1c52 50%, #312e8c 100%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
