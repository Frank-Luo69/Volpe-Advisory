import Link from 'next/link'

export function VaNav() {
  return (
    <header className="va-nav">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-navy font-semibold">Volpe Advisory</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {[
            ['Services', '/services'],
            ['Industries', '/industries'],
            ['Cases', '/cases'],
            ['Insights', '/insights'],
            ['Team', '/team'],
            ['Careers', '/careers'],
            ['Contact', '/contact']
          ].map(([label, href]) => (
            <Link key={href} href={href as string} className="text-graphite hover:text-navy">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
