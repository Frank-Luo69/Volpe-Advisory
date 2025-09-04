import './globals.css'
import type { Metadata } from 'next'
import { cn } from '@/lib/utils'
import { VaNav } from '@/components/va-nav'
import { VaFooter } from '@/components/va-footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://frank-luo69.github.io/volpe-advisory-site'),
  title: {
    default: 'Volpe Advisory',
    template: '%s · Volpe Advisory'
  },
  description: 'From insight to measurable outcomes.',
  alternates: {
    canonical: '/'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <VaNav />
        <main className={cn('min-h-screen')}>{children}</main>
        <VaFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Volpe Advisory',
              url: 'https://frank-luo69.github.io/volpe-advisory-site',
              logo: '/favicon.svg'
            })
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              const onScroll=()=>{document.body.dataset.nav = window.scrollY>8? 'dark' : ''}
              document.addEventListener('scroll', onScroll, { passive: true });
              onScroll();
            `
          }}
        />
      </body>
    </html>
  )
}
