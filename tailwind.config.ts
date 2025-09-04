import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './src/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx,mdx}',
    './content/**/*.{md,mdx}'
  ],
  theme: {
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          lg: '2rem'
        },
        screens: {
          xl: '1200px',
          '2xl': '1280px'
        }
      },
      colors: {
        navy: 'var(--color-navy)',
        graphite: 'var(--color-graphite)',
        offwhite: 'var(--color-offwhite)',
        copper: 'var(--color-copper)',
        teal: 'var(--color-teal)'
      },
      borderRadius: {
        card: 'var(--radius-card)'
      },
      boxShadow: {
        subtle: 'var(--shadow-subtle)'
      },
      fontSize: {
        h1: ['56px', { lineHeight: '1.1', fontWeight: '700' }],
        h2: ['40px', { lineHeight: '1.2', fontWeight: '700' }],
        h3: ['28px', { lineHeight: '1.3', fontWeight: '600' }],
        body: ['18px', { lineHeight: '1.6' }]
      }
    }
  },
  plugins: []
}

export default config
