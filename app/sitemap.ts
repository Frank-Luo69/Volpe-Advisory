import { allCases, allInsights } from 'contentlayer/generated'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://frank-luo69.github.io/volpe-advisory-site'
  const staticRoutes = [
    '',
    '/services',
    '/industries',
    '/cases',
    '/insights',
    '/team',
    '/careers',
    '/contact'
  ]
  const items: MetadataRoute.Sitemap = staticRoutes.map((p) => ({ url: `${base}${p}` }))
  items.push(
    ...allCases.map((c) => ({ url: `${base}/cases/${c.slug}` })),
    ...allInsights.map((i) => ({ url: `${base}/insights/${i.slug}` }))
  )
  return items
}
