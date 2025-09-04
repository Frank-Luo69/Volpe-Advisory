export function VaSectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8">
      <h2 className="va-h2">{title}</h2>
      {subtitle && <p className="text-graphite/80 mt-2">{subtitle}</p>}
    </div>
  )
}
