import Link from 'next/link'
import { allInsights } from 'contentlayer/generated'

export const dynamic = 'force-static'

export default function InsightsPage() {
  const items = [...allInsights].sort((a, b) => (a.date > b.date ? -1 : 1))
  return (
    <div className="container va-section">
      <h1 className="va-h1 mb-4">Insights</h1>
      <ul className="grid gap-4 md:grid-cols-3">
        {items.map((i) => (
          <li key={i.slug} className="va-card p-4">
            <h3 className="va-h3">{i.title}</h3>
            <p className="text-body text-graphite/80">{i.summary}</p>
            <Link href={`/insights/${i.slug}`} className="text-teal mt-2 inline-flex hover:underline">
              Read →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
