import { useState, useEffect } from 'react'
import { personal } from '../data/portfolioData'
import resumePdf from '../assets/Darshan_Chauhan_Resume.pdf'

const NAV_LINKS = [
  { label: 'Skills',         href: '#skills',         path: 'skills' },
  { label: 'Projects',       href: '#projects',       path: 'projects' },
  { label: 'Education',      href: '#education',      path: 'education' },
  { label: 'Certifications', href: '#certifications', path: 'certifications' },
  { label: 'Contact',        href: '#contact',        path: 'contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [active, setActive]       = useState('skills')
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  /* ── scroll observer ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── intersection observer: highlight active section ── */
  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href))
    if (!sections.some(Boolean)) return
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const link = NAV_LINKS.find(l => l.href === `#${e.target.id}`)
            if (link) setActive(link.path)
          }
        })
      },
      { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
    )
    sections.forEach(s => s && obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const isDark = theme === 'dark'

  const navBg = isDark
    ? scrolled ? 'rgba(22,16,12,0.95)' : 'rgba(22,16,12,0.85)'
    : scrolled ? 'rgba(246,242,235,0.95)' : 'rgba(246,242,235,0.85)'

  const borderCol = isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-all duration-300"
      style={{
        backgroundColor: navBg,
        borderColor: borderCol,
        boxShadow: isDark ? '0 4px 24px rgba(0,0,0,0.45)' : '0 4px 24px rgba(34,22,16,0.06)',
      }}
    >
      <div className="h-20 w-full px-5 md:px-8 lg:px-16 flex items-center justify-between gap-6">

        {/* ── Monogram Logo Only (Name/title removed per request) ── */}
        <a href="#top" className="flex items-center group focus:outline-none shrink-0" aria-label="Home">
          <div
            className="h-9 w-9 rounded-lg flex items-center justify-center font-bold text-sm transition-colors group-hover:border-[--copper]"
            style={{
              fontFamily: "'Space Mono', monospace",
              backgroundColor: isDark ? 'var(--espresso-card)' : 'var(--cream-card)',
              border: `1px solid ${isDark ? 'rgba(250,245,238,0.12)' : 'rgba(58,39,30,0.15)'}`,
              color: 'var(--copper)',
            }}
          >
            {personal.initials}
          </div>
        </a>

        {/* ── Desktop Nav Links ── */}
        <nav className="hidden xl:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href, path }) => (
            <a
              key={path}
              href={href}
              onClick={() => setActive(path)}
              className="text-xs font-bold uppercase transition-colors duration-150"
              style={{
                fontFamily: "'Space Mono', monospace",
                letterSpacing: '0.06em',
                color: active === path
                  ? 'var(--copper)'
                  : isDark ? 'var(--almond-body)' : 'var(--espresso-muted)',
              }}
              onMouseEnter={e => { if (active !== path) e.currentTarget.style.color = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
              onMouseLeave={e => { if (active !== path) e.currentTarget.style.color = isDark ? 'var(--almond-body)' : 'var(--espresso-muted)' }}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* ── Right Controls ── */}
        <div className="flex items-center gap-3">

          {/* Light / Dark icon-only toggle (no text) */}
          <div
            className="flex items-center p-1 rounded-full"
            style={{
              backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
              border: `1px solid ${isDark ? 'rgba(250,245,238,0.12)' : 'rgba(58,39,30,0.15)'}`,
            }}
          >
            <button
              type="button"
              aria-label="Switch to Light Theme"
              onClick={() => toggleTheme('light')}
              className="flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200"
              style={{
                backgroundColor: theme === 'light' ? 'var(--copper)' : 'transparent',
                color: theme === 'light' ? '#ffffff' : (isDark ? 'var(--taupe-muted)' : 'var(--espresso-muted)'),
              }}
              title="Light Mode"
            >
              <span className="material-symbols-outlined text-[16px]">light_mode</span>
            </button>
            <button
              type="button"
              aria-label="Switch to Dark Theme"
              onClick={() => toggleTheme('dark')}
              className="flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200"
              style={{
                backgroundColor: theme === 'dark' ? 'var(--copper)' : 'transparent',
                color: theme === 'dark' ? '#ffffff' : (isDark ? 'var(--taupe-muted)' : 'var(--espresso-muted)'),
              }}
              title="Dark Mode"
            >
              <span className="material-symbols-outlined text-[16px]">dark_mode</span>
            </button>
          </div>

          {/* Resume Download Button (<download_icon> RESUME) */}
          <a
            href={resumePdf}
            download="Darshan_Chauhan_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 shadow-sm"
            style={{
              fontFamily: "'Space Mono', monospace",
              backgroundColor: 'var(--copper)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'var(--copper-hover)'
              e.currentTarget.style.boxShadow = '0 0 16px rgba(217,93,40,0.45)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'var(--copper)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>RESUME</span>
          </a>

          {/* Mobile hamburger */}
          <button
            className="xl:hidden flex items-center justify-center w-9 h-9 rounded-lg transition-colors"
            style={{ color: isDark ? 'var(--almond-body)' : 'var(--espresso-muted)' }}
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle mobile menu"
          >
            <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* ── Mobile Nav Drawer ── */}
      {mobileOpen && (
        <nav
          className="xl:hidden border-t px-5 py-5 flex flex-col gap-4"
          style={{
            borderColor: isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)',
            backgroundColor: isDark ? 'var(--espresso-base)' : 'var(--cream-base)',
          }}
        >
          {NAV_LINKS.map(({ label, href, path }) => (
            <a
              key={path}
              href={href}
              onClick={() => { setActive(path); setMobileOpen(false) }}
              className="text-xs font-bold uppercase transition-colors"
              style={{
                fontFamily: "'Space Mono', monospace",
                letterSpacing: '0.06em',
                color: active === path ? 'var(--copper)' : (isDark ? 'var(--almond-body)' : 'var(--espresso-muted)'),
              }}
            >
              {label}
            </a>
          ))}

          {/* Mobile Resume CTA */}
          <a
            href={resumePdf}
            download="Darshan_Chauhan_Resume.pdf"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white mt-2"
            style={{ fontFamily: "'Space Mono', monospace", backgroundColor: 'var(--copper)' }}
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>RESUME</span>
          </a>
        </nav>
      )}
    </header>
  )
}
