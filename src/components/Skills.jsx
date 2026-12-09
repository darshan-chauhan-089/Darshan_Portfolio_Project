/* Skills.jsx — Section 03
   Interactive Floating Skills Constellation
   - Inspired by modern interactive developer radars (LeetCode style)
   - 100% viewport-optimized (fits standard screens without vertical scrolling)
   - Authentic tech brand SVGs, domain filters, and interactive HUD
   - Fully light and dark theme adaptive
*/

import React from 'react'
import FloatingSkillsConstellation from './FloatingSkillsConstellation'

export default function Skills({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  return (
    <section
      className="w-full pt-16 sm:pt-20 pb-16 border-b transition-colors duration-300 scroll-mt-20"
      style={{
        backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
        borderColor: isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)',
      }}
      id="skills"
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className="flex items-center justify-between pb-4 sm:pb-6 mb-6 sm:mb-8"
          style={{ borderBottom: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}` }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              [ 01 ]
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold uppercase"
              style={{
                fontFamily: "'Syne', sans-serif",
                letterSpacing: '-0.02em',
                color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)',
              }}
            >
              Skills & Tools
            </h2>
          </div>
          <span
            className="text-xs uppercase tracking-wider hidden sm:block"
            style={{ fontFamily: "'Space Mono', monospace", color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-subtle)' }}
          >
            Technical Arsenal
          </span>
        </div>

        {/* Interactive Floating Skills Constellation (All-in-one interactive skill radar) */}
        <FloatingSkillsConstellation isDark={isDark} />
      </div>
    </section>
  )
}
