import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Base
        'ivory': '#F8F8F6',
        'charcoal': '#111111',
        // Gold palette
        'gold': '#C6A75E',
        'gold-light': '#E7D7A5',
        'gold-dark': '#8C6B2F',
        // Text aliases for backward compatibility or easier reading
        'text-primary': '#111111', // was #5A4A42
        'text-secondary': '#4A4A4A', // was #8B7A6F
      },
      fontFamily: {
        'serif': ['var(--font-playfair)'],
        'serif-sc': ['var(--font-playfair-sc)', 'serif'],
        'cormorant': ['var(--font-cormorant)', 'serif'],
        'cinzel': ['var(--font-cinzel)', 'serif'],
        'script': ['var(--font-great-vibes)'],
        'allura': ['var(--font-allura)', 'cursive'],
        'parisienne': ['var(--font-parisienne)', 'cursive'],
        'sans': ['var(--font-inter)'],
        'handwriting': ['Caveat', 'cursive'],
      },
      backgroundImage: {
        'paper-texture': "url('/paper-texture.png')",
        'gold-gradient': 'linear-gradient(135deg, #C6A75E 0%, #E7D7A5 50%, #8C6B2F 100%)',
      },
    },
  },
  plugins: [],
}
export default config
