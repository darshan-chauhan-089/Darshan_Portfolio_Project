import { personal } from '../data/portfolioData'

const FOOTER_LINKS = [
  { label: 'GitHub',   href: personal.github },
  { label: 'LinkedIn', href: personal.linkedin },
  { label: 'YouTube',  href: personal.youtube },
  { label: 'Resume',   href: personal.resume },
]

export default function Footer({ theme = 'dark' }) {
  const isDark = theme === 'dark'
  const year = new Date().getFullYear()

  const bgStyle = {
    backgroundColor: isDark ? '#120D0A' : '#ECE5DA',
    borderColor: isDark ? 'rgba(250,245,238,0.1)' : 'rgba(58,39,30,0.12)',
  }

  return (
    <footer className="w-full border-t transition-colors duration-300" style={bgStyle}>
      <div className="w-full px-5 md:px-8 lg:px-16 py-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">

          {/* Brand */}
          <div className="md:col-span-5 flex flex-col gap-1">
            <span
              className="text-base font-bold uppercase tracking-tight"
              style={{ fontFamily: "'Manrope', sans-serif", letterSpacing: '-0.01em', color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
            >
              {personal.name}
            </span>
            <p
              className="text-xs uppercase tracking-wider"
              style={{ fontFamily: "'Space Mono', monospace", color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-subtle)' }}
            >
              Computer Engineering Student • Full Stack MERN Developer • © {year}
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-5 flex items-center flex-wrap gap-x-5 gap-y-1">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-xs uppercase font-semibold transition-colors"
                style={{ fontFamily: "'Space Mono', monospace", color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--copper)'}
                onMouseLeave={e => e.currentTarget.style.color = isDark ? 'var(--taupe-muted)' : 'var(--espresso-muted)'}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <div className="md:col-span-2 flex md:justify-end items-center">
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase transition-colors"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
              onMouseEnter={e => e.currentTarget.style.color = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--copper)'}
            >
              <span className="material-symbols-outlined text-sm">north</span>
              <span>Top</span>
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}
