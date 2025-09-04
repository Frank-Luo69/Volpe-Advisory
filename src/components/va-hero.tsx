import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function VaHero({
  title,
  subtitle,
  primaryCta,
  secondaryCta
}: {
  title: string
  subtitle: string
  primaryCta: { href: string; label: string }
  secondaryCta: { href: string; label: string }
}) {
  return (
    <section className="va-section pt-16">
      <div className="container text-center max-w-3xl">
        <h1 className="va-h1">{title}</h1>
  <p className="mt-4 text-body text-graphite/80">{subtitle}</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link href={primaryCta.href} className="btn-primary">
            {primaryCta.label}
          </Link>
          <Link href={secondaryCta.href} className="btn-secondary">
            {secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  )
}
