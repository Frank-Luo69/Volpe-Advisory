import { VaHero } from '@/components/va-hero'
import { VaSectionHeader } from '@/components/va-section-header'
import { VaServiceCard } from '@/components/va-service-card'
import { VaCaseCard } from '@/components/va-case-card'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      <VaHero
        title="From insight to measurable outcomes."
        subtitle="Clear strategy. Disciplined execution. Evidence you can trust."
        primaryCta={{ href: '/contact', label: 'Book a 30-minute intro call' }}
        secondaryCta={{ href: '/services/overview.pdf', label: 'Download our services overview' }}
      />

      <section className="va-section">
  <div className="container text-center text-body text-graphite/80">
          12–24 week impact sprints · 85%+ engagement renewal · Practitioners with operator background
        </div>
      </section>

      <section className="va-section">
        <div className="container">
          <VaSectionHeader title="Services" subtitle="How we help" />
          <div className="grid gap-6 md:grid-cols-3">
            <VaServiceCard
              title="Strategy & Operating Model"
              description="We help leadership make explicit choices about where to play and how to win, then translate strategy into org design, governance, and ways-of-working. Outcomes: clearer accountability, faster decisions, and a prioritised value-tied roadmap."
            />
            <VaServiceCard
              title="Go-to-Market Acceleration"
              description="Experiment-led sprints to validate channels, pricing, and messaging. We shorten the path from pilot to scale with tight feedback loops, simple dashboards, and enablement for sales and success teams."
            />
            <VaServiceCard
              title="Data & AI for Impact"
              description="Build lightweight data foundations and practical AI assistants around critical KPIs. Focus on last-mile adoption and measurable lift in frontline productivity."
            />
          </div>
        </div>
      </section>

      <section className="va-section bg-offwhite">
        <div className="container">
          <VaSectionHeader title="Volpe Method" subtitle="Our way of working" />
          <div className="grid gap-4 md:grid-cols-5">
            {[
              ['Diagnose', 'interviews, rapid data scan, problem map.'],
              ['Prioritise', 'impact × feasibility matrix; hit high-leverage wins first.'],
              ['Design', 'blueprint, RACI, milestones.'],
              ['Deliver', '4-week sprints with weekly reviews.'],
              ['Embed', 'docs, training, dashboards, operating cadence.']
            ].map(([title, caption]) => (
              <div key={title} className="va-card p-4 text-center">
                <div className="va-h3 mb-2">{title}</div>
                <p className="text-body text-graphite/80">{caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="va-section">
        <div className="container">
          <VaSectionHeader title="Featured cases" />
          <div className="grid gap-6 md:grid-cols-2">
            <VaCaseCard title="B2B SaaS (ANZ)" summary="Sales cycle ↓18% within 12 weeks; Win-rate +4pp; Churn −1.6pp." href="/cases/b2b-saas-anz" />
            <VaCaseCard title="Consumer brand (APAC)" summary="Cost-to-serve −12% in 2 sprints; NPS +9." href="/cases/consumer-brand-apac" />
          </div>
          <p className="mt-4 text-body text-graphite/70 italic">
            *Figures are client-approved or anonymised; results vary by baseline and execution.*
          </p>
        </div>
      </section>

      <section className="va-section bg-offwhite">
        <div className="container">
          <VaSectionHeader title="Insights" />
          <ul className="grid gap-3 md:grid-cols-3">
            {[
              ['A 90-Day Operating Rhythm for Scale-ups', '/insights/operating-rhythm-90-days'],
              ['Pricing Experiments That Don’t Backfire', '/insights/pricing-experiments-dont-backfire'],
              ['Practical AI: From Demos to Daily Use', '/insights/practical-ai-demos-to-daily']
            ].map(([t, href]) => (
              <li key={href} className="va-card p-4">
                <Link href={href as string} className="font-medium text-navy hover:underline">
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
