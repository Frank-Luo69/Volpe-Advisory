export function VaFooter() {
  return (
    <footer className="mt-24 border-t border-graphite/10">
      <div className="container py-8 text-sm text-graphite/70 flex items-center justify-between">
        <div>© {new Date().getFullYear()} Volpe Advisory</div>
        <div className="flex gap-4">
          <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
          <a href="/robots.txt" className="hover:underline">Robots</a>
        </div>
      </div>
    </footer>
  )
}
