/* Projects.jsx — Section 02
   Projects Showcase:
   - 3 project cards in a single horizontal row on desktop (lg:grid-cols-3)
   - Landing page preview image at the top of each card (project-1, project-2, project-3)
   - Concise, recruiter-friendly descriptions & authentic tech tags
   - GITHUB link on bottom-left, animated floating LIVE DEMO on bottom-right
*/

import { useState } from 'react'
import { projects } from '../data/portfolioData'

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Web', value: 'web' },
]

function ProjectCard({ item, index, total, isDark }) {
  const cardBg     = isDark ? 'var(--espresso-card)'     : 'var(--cream-card)'
  const mediaBg    = isDark ? 'var(--espresso-surface)'  : 'var(--cream-elevated)'
  const tagBg      = isDark ? 'var(--espresso-surface)'  : 'var(--cream-surface)'
  const borderBase = isDark ? 'rgba(250,245,238,0.10)'   : 'rgba(58,39,30,0.12)'
  const textHead   = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)'
  const textMuted  = isDark ? 'var(--almond-body)'       : 'var(--espresso-muted)'
  const textSubtle = isDark ? 'var(--taupe-muted)'       : 'var(--espresso-subtle)'

  const hasLiveDemo = item.demo && item.demo !== '#'

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col justify-between h-full transition-all duration-300 group shadow-md"
      style={{
        backgroundColor: cardBg,
        border: `1px solid ${borderBase}`,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(217,93,40,0.5)'
        e.currentTarget.style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = borderBase
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* ── Top Area: Landing Page Preview Image + Content ── */}
      <div>
        {/* Landing page preview screenshot */}
        <div
          className="relative overflow-hidden border-b"
          style={{
            aspectRatio: '16/9',
            backgroundColor: mediaBg,
            borderColor: borderBase,
          }}
        >
          <img
            src={item.image}
            alt={`${item.title} landing page`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Optional Achievement Badge (JanAwaaz Top 12 Finalist) */}
          {item.achievement && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-white text-[10px] uppercase font-bold tracking-wider shadow-md"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  backgroundColor: 'var(--copper)',
                }}
              >
                <span className="material-symbols-outlined text-xs">emoji_events</span>
                Top 12 Finalist
              </span>
            </div>
          )}
        </div>

        <div className="p-5 pb-0">
          {/* Category Label & Card Index */}
          <div className="flex items-center justify-between mb-2">
            <span
              className="text-[10px] uppercase tracking-widest font-bold"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              {item.category.toUpperCase()}
            </span>
            <span
              className="text-[10px] uppercase tracking-wider"
              style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}
            >
              {String(index + 1).padStart(2, '0')} // {String(total).padStart(2, '0')}
            </span>
          </div>

          {/* Project Title */}
          <h3
            className="text-lg font-bold mb-2.5 transition-colors group-hover:text-[--copper] leading-snug"
            style={{ fontFamily: "'Syne', sans-serif", color: textHead }}
          >
            {item.title}
          </h3>

          {/* Concise & Recruiter-Friendly Description */}
          <p
            className="text-xs sm:text-[13px] leading-relaxed mb-4"
            style={{ fontFamily: "'Manrope', sans-serif", color: textMuted }}
          >
            {item.desc}
          </p>

          {/* All Relevant Technology Tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {item.tags.map((tag, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-medium tracking-wider transition-colors"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  backgroundColor: tagBg,
                  border: `1px solid ${borderBase}`,
                  color: textHead,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Footer: GitHub (Left) + Animated Live Demo (Right) ── */}
      <div
        className="flex items-center justify-between px-5 py-3.5 mt-auto"
        style={{ borderTop: `1px solid ${borderBase}` }}
      >
        {/* Bottom Left: GitHub Link */}
        <a
          href={item.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase transition-colors"
          style={{ fontFamily: "'Space Mono', monospace", color: textMuted }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--copper)' }}
          onMouseLeave={e => { e.currentTarget.style.color = textMuted }}
        >
          <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          <span>GITHUB</span>
        </a>

        {/* Bottom Right: Live Demo Button with Continuous Floating Animation */}
        {hasLiveDemo ? (
          <a
            href={item.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-demo-float inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:brightness-110"
            style={{
              fontFamily: "'Space Mono', monospace",
              backgroundColor: 'var(--copper)',
              animationDelay: `${index * 0.75}s`,
            }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
            </span>
            <span>LIVE DEMO</span>
            <span className="material-symbols-outlined text-xs">arrow_outward</span>
          </a>
        ) : (
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider select-none"
            style={{
              fontFamily: "'Space Mono', monospace",
              backgroundColor: tagBg,
              border: `1px solid ${borderBase}`,
              color: textSubtle,
            }}
            title="Source code available on GitHub"
          >
            <span>HACKATHON BUILD</span>
          </span>
        )}
      </div>
    </div>
  )
}

export default function Projects({ theme = 'dark' }) {
  const isDark = theme === 'dark'
  const [activeFilter, setActiveFilter] = useState('all')

  const visible = projects.filter(p =>
    activeFilter === 'all' || p.category === activeFilter
  )

  return (
    <section
      className="w-full pt-16 sm:pt-20 pb-16 border-b transition-colors duration-300 scroll-mt-20"
      style={{
        backgroundColor: isDark ? 'var(--espresso-base)' : 'var(--cream-base)',
        borderColor: isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)',
      }}
      id="projects"
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-6 mb-6 sm:mb-8"
          style={{ borderBottom: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}` }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              [ 02 ]
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold uppercase"
              style={{
                fontFamily: "'Syne', sans-serif",
                letterSpacing: '-0.02em',
                color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)',
              }}
            >
              Projects
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map(({ label, value }) => {
              const isActive = activeFilter === value
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => setActiveFilter(value)}
                  className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-200"
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    backgroundColor: isActive ? 'var(--copper)' : (isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)'),
                    border: isActive ? '1px solid var(--copper)' : `1px solid ${isDark ? 'rgba(250,245,238,0.12)' : 'rgba(58,39,30,0.12)'}`,
                    color: isActive ? '#ffffff' : (isDark ? 'var(--almond-body)' : 'var(--espresso-muted)'),
                    boxShadow: isActive ? '0 0 10px rgba(217,93,40,0.35)' : 'none',
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── 3-Card Single Horizontal Row Grid on Desktop (lg:grid-cols-3) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.id}
              item={p}
              index={i}
              total={visible.length}
              isDark={isDark}
            />
          ))}
        </div>

        {visible.length === 0 && (
          <p
            className="text-center py-16"
            style={{
              fontFamily: "'Space Mono', monospace",
              color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-muted)',
              fontSize: '0.8rem',
            }}
          >
            No projects found in this category.
          </p>
        )}
      </div>
    </section>
  )
}
