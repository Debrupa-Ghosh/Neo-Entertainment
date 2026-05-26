import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7C3AED',
        'primary-dark': '#6D28D9',
        'primary-light': '#A78BFA',
        'primary-lighter': '#EDE9FE',
        'sidebar-bg': '#1a1625',
        'sidebar-hover': '#2d2640',
        'sidebar-active': '#7C3AED',
      },
    },
  },
  plugins: [],
}
export default config
