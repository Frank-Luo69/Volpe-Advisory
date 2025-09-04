import { notFound } from 'next/navigation'
import { allCases } from 'contentlayer/generated'

export const dynamic = 'force-static'

export default function CasePage({ params }: { params: { slug: string } }) {
  const doc = allCases.find((c) => c.slug === params.slug)
  if (!doc) return notFound()
  return (
    <div className="container va-section">
      <h1 className="va-h1 mb-2">{doc.title}</h1>
      <p className="text-graphite/80">{doc.summary}</p>
    </div>
  )
}

export function generateStaticParams() {
  return allCases.map((c) => ({ slug: c.slug }))
}
