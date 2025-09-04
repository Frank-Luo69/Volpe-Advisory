import { notFound } from 'next/navigation'
import { allInsights } from 'contentlayer/generated'

export const dynamic = 'force-static'

export default function InsightPage({ params }: { params: { slug: string } }) {
  const doc = allInsights.find((i) => i.slug === params.slug)
  if (!doc) return notFound()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: doc.title,
    datePublished: doc.date,
    author: { '@type': 'Organization', name: 'Volpe Advisory' }
  }
  return (
    <div className="container va-section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="va-h1 mb-2">{doc.title}</h1>
      <p className="text-graphite/80">{doc.summary}</p>
    </div>
  )
}

export function generateStaticParams() {
  return allInsights.map((i) => ({ slug: i.slug }))
}
