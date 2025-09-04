import Link from 'next/link'
import { allCases } from 'contentlayer/generated'

export const dynamic = 'force-static'

export default function CasesPage() {
  const items = [...allCases].sort((a, b) => (a.date > b.date ? -1 : 1))
  return (
    <div className="container va-section">
      <h1 className="va-h1 mb-4">Cases</h1>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((c) => (
          <li key={c.slug} className="va-card p-4">
            <h3 className="va-h3">{c.title}</h3>
            <p className="text-body text-graphite/80">{c.summary}</p>
            <Link href={`/cases/${c.slug}`} className="text-teal mt-2 inline-flex hover:underline">
              Read case →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
