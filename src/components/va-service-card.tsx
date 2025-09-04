import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function VaServiceCard({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardHeader>
        <h3 className="va-h3">{title}</h3>
      </CardHeader>
      <CardContent>
  <p className="text-graphite/80 text-body leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}
