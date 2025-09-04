import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function VaCaseCard({ title, summary, href }: { title: string; summary: string; href: string }) {
  return (
    <Card>
      <CardHeader>
        <h3 className="va-h3">{title}</h3>
      </CardHeader>
      <CardContent>
  <p className="text-graphite/80 text-body leading-relaxed">{summary}</p>
        <Link href={href} className="text-teal mt-3 inline-flex hover:underline">
          Read case →
        </Link>
      </CardContent>
    </Card>
  )
}
