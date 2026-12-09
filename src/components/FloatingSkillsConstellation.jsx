/* FloatingSkillsConstellation.jsx
   Interactive, floating circular skill constellation inspired by LeetCode skills radar
   - Spaciously placed, non-overlapping anchor positions
   - Uniform circular bubbles with authentic brand SVGs & readable labels
   - Independent GPU-accelerated continuous floating animations
   - Filterable by technical domain with interactive detail inspection
*/

import React, { useState } from 'react'
import { getTechIcon } from './TechIcons'

// Comprehensive skill constellation data with spacious, balanced coordinates (x%, y%)
// Coordinates optimized for compact single-screen viewing without vertical scrolling
export const CONSTELLATION_SKILLS = [
  // ── Languages (Left cluster) ──
  { id: 'js',     name: 'JavaScript', short: 'JS',         cat: 'languages', x: 14, y: 22, level: 'Advanced',   duration: 6.8, delay: -1.2, floatType: 'float-a' },
  { id: 'python', name: 'Python',     short: 'Python',     cat: 'languages', x: 23, y: 16, level: 'Intermediate', duration: 7.4, delay: -2.5, floatType: 'float-b' },
  { id: 'java',   name: 'Java',       short: 'Java',       cat: 'languages', x: 11, y: 44, level: 'Intermediate', duration: 6.2, delay: -0.8, floatType: 'float-c' },
  { id: 'c',      name: 'C Language', short: 'C',          cat: 'languages', x: 21, y: 48, level: 'Intermediate', duration: 8.0, delay: -3.1, floatType: 'float-d' },

  // ── Frontend (Center-left) ──
  { id: 'react',  name: 'React.js',   short: 'React',      cat: 'frontend',  x: 37, y: 18, level: 'Advanced',   duration: 7.1, delay: -1.9, floatType: 'float-b' },
  { id: 'tailwind',name:'Tailwind CSS',short: 'Tailwind',  cat: 'frontend',  x: 48, y: 14, level: 'Advanced',   duration: 6.5, delay: -4.0, floatType: 'float-a' },
  { id: 'html5',  name: 'HTML5',      short: 'HTML5',      cat: 'frontend',  x: 34, y: 38, level: 'Expert',     duration: 7.8, delay: -2.2, floatType: 'float-c' },
  { id: 'css3',   name: 'CSS3',       short: 'CSS3',       cat: 'frontend',  x: 46, y: 36, level: 'Advanced',   duration: 6.9, delay: -0.5, floatType: 'float-d' },

  // ── Backend (Center-right) ──
  { id: 'node',   name: 'Node.js',    short: 'Node.js',    cat: 'backend',   x: 62, y: 16, level: 'Advanced',   duration: 7.6, delay: -3.4, floatType: 'float-a' },
  { id: 'express',name: 'Express.js', short: 'Express',    cat: 'backend',   x: 74, y: 18, level: 'Advanced',   duration: 6.3, delay: -1.7, floatType: 'float-b' },
  { id: 'rest',   name: 'REST APIs',  short: 'REST APIs',  cat: 'backend',   x: 58, y: 36, level: 'Advanced',   duration: 8.2, delay: -4.5, floatType: 'float-c' },
  { id: 'socket', name: 'Socket.IO',  short: 'Socket.io',  cat: 'backend',   x: 70, y: 38, level: 'Intermediate', duration: 7.0, delay: -2.8, floatType: 'float-d' },
  { id: 'jwt',    name: 'JWT Auth',   short: 'JWT',        cat: 'backend',   x: 64, y: 54, level: 'Advanced',   duration: 6.6, delay: -0.9, floatType: 'float-a' },

  // ── Databases (Center bottom) ──
  { id: 'mongo',  name: 'MongoDB',    short: 'MongoDB',    cat: 'databases', x: 38, y: 56, level: 'Advanced',   duration: 7.5, delay: -3.7, floatType: 'float-b' },
  { id: 'sql',    name: 'SQL',        short: 'SQL',        cat: 'databases', x: 50, y: 54, level: 'Intermediate', duration: 6.7, delay: -1.4, floatType: 'float-c' },
  { id: 'mysql',  name: 'MySQL',      short: 'MySQL',      cat: 'databases', x: 44, y: 72, level: 'Intermediate', duration: 8.1, delay: -4.2, floatType: 'float-d' },

  // ── DevOps & Cloud (Bottom-left & bottom-center) ──
  { id: 'azure',  name: 'Microsoft Azure', short: 'Azure', cat: 'devops',    x: 13, y: 68, level: 'Certified',  duration: 7.2, delay: -2.1, floatType: 'float-a' },
  { id: 'docker', name: 'Docker',     short: 'Docker',     cat: 'devops',    x: 23, y: 64, level: 'Intermediate', duration: 6.4, delay: -0.3, floatType: 'float-b' },
  { id: 'git',    name: 'Git & GitHub',short: 'Git',       cat: 'devops',    x: 32, y: 74, level: 'Advanced',   duration: 7.9, delay: -3.9, floatType: 'float-c' },
  { id: 'cicd',   name: 'CI/CD Pipelines', short: 'CI/CD', cat: 'devops',    x: 56, y: 72, level: 'Intermediate', duration: 6.8, delay: -1.6, floatType: 'float-d' },

  // ── CS Fundamentals (Right cluster) ──
  { id: 'dsa',    name: 'Data Structures & Algorithms', short: 'DSA', cat: 'cs', x: 86, y: 24, level: 'Elite (Top 1%)', duration: 7.7, delay: -2.6, floatType: 'float-a' },
  { id: 'oop',    name: 'Object-Oriented Programming', short: 'OOP', cat: 'cs',  x: 82, y: 44, level: 'Advanced',   duration: 6.5, delay: -4.4, floatType: 'float-b' },
  { id: 'os',     name: 'Operating Systems', short: 'OS',   cat: 'cs',       x: 76, y: 66, level: 'Core',       duration: 8.3, delay: -1.1, floatType: 'float-c' },
  { id: 'networks',name:'Computer Networks', short: 'Networks', cat: 'cs',   x: 88, y: 62, level: 'Core',       duration: 7.0, delay: -3.3, floatType: 'float-d' },
]

const CATEGORIES = [
  { id: 'all',       label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend',  label: 'Frontend' },
  { id: 'backend',   label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'devops',    label: 'Cloud & DevOps' },
  { id: 'cs',        label: 'CS Fundamentals' },
]

export default function FloatingSkillsConstellation({ isDark }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedSkill, setSelectedSkill]   = useState(null)
  const [hoveredSkill, setHoveredSkill]     = useState(null)

  const cardBg     = isDark ? 'var(--espresso-card)'     : 'var(--cream-card)'
  const surfaceBg  = isDark ? 'var(--espresso-surface)'  : 'var(--cream-surface)'
  const borderBase = isDark ? 'rgba(250,245,238,0.10)'   : 'rgba(58,39,30,0.12)'
  const textHead   = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)'
  const textSubtle = isDark ? 'var(--taupe-muted)'       : 'var(--espresso-subtle)'

  // Determine if a skill belongs to active filter
  const isSkillActive = (skill) => {
    return activeCategory === 'all' || skill.cat === activeCategory
  }

  // Active detail item (selected or hovered)
  const activeDetail = selectedSkill || hoveredSkill

  return (
    <div
      className="rounded-2xl p-4 sm:p-5 border mb-0 relative overflow-hidden transition-all duration-300 shadow-xl"
      style={{
        backgroundColor: cardBg,
        borderColor: borderBase,
      }}
    >
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: 'rgba(217,93,40,0.06)' }}
      />

      {/* ── Constellation Header & Filter Pills ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b relative z-10" style={{ borderColor: borderBase }}>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--copper)' }} />
            <span
              className="text-[10px] sm:text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              Interactive Skill Constellation
            </span>
          </div>
          <h3
            className="text-base sm:text-lg font-bold uppercase tracking-tight"
            style={{ fontFamily: "'Syne', sans-serif", color: textHead }}
          >
            Technical Orbit & Proficiencies
          </h3>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id)
                  setSelectedSkill(null)
                }}
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all duration-200"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  backgroundColor: isActive ? 'var(--copper)' : surfaceBg,
                  color: isActive ? '#ffffff' : (isDark ? 'var(--almond-body)' : 'var(--espresso-muted)'),
                  border: `1px solid ${isActive ? 'var(--copper)' : borderBase}`,
                  boxShadow: isActive ? '0 0 10px rgba(217,93,40,0.35)' : 'none',
                }}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Compact Constellation Canvas (fits 100% viewport without scrolling) ── */}
      <div
        className="relative w-full h-[390px] sm:h-[420px] md:h-[450px] lg:h-[470px] my-3 select-none overflow-hidden"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 50%, rgba(32,23,18,0.7) 0%, rgba(22,16,12,0.95) 100%)'
            : 'radial-gradient(circle at 50% 50%, rgba(239,232,222,0.7) 0%, rgba(246,242,235,0.95) 100%)',
          borderRadius: '12px',
          border: `1px solid ${isDark ? 'rgba(250,245,238,0.06)' : 'rgba(58,39,30,0.08)'}`,
        }}
      >
        {/* Subtle Constellation Grid Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(${isDark ? 'rgba(250,245,238,0.2)' : 'rgba(58,39,30,0.2)'} 1px, transparent 1px)`,
            backgroundSize: '36px 36px',
          }}
        />

        {/* Render each floating uniform circular bubble */}
        {CONSTELLATION_SKILLS.map(skill => {
          const IconComp  = getTechIcon(skill.name)
          const inFilter  = isSkillActive(skill)
          const isSelected = selectedSkill?.id === skill.id
          const isHovered  = hoveredSkill?.id === skill.id

          // Sleek, compact uniform bubble size
          const bubbleSize = 68 // px

          return (
            <div
              key={skill.id}
              className={`absolute ${skill.floatType}`}
              style={{
                left: `calc(${skill.x}% - ${bubbleSize / 2}px)`,
                top: `calc(${skill.y}% - ${bubbleSize / 2}px)`,
                width: `${bubbleSize}px`,
                height: `${bubbleSize}px`,
                zIndex: isSelected || isHovered ? 30 : 10,
                animationDuration: `${skill.duration}s`,
                animationDelay: `${skill.delay}s`,
                pointerEvents: inFilter ? 'auto' : 'none',
              }}
            >
              <div
                className="w-full h-full flex flex-col items-center justify-center rounded-full cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor: isDark ? 'rgba(32,23,18,0.92)' : 'rgba(239,232,222,0.92)',
                  backdropFilter: 'blur(8px)',
                  border: isSelected || isHovered
                    ? '2px solid var(--copper)'
                    : `1px solid ${inFilter ? (isDark ? 'rgba(250,245,238,0.18)' : 'rgba(58,39,30,0.20)') : 'transparent'}`,
                  boxShadow: isSelected || isHovered
                    ? '0 0 20px rgba(217,93,40,0.5)'
                    : (inFilter ? (isDark ? '0 4px 10px rgba(0,0,0,0.35)' : '0 4px 10px rgba(34,22,16,0.06)') : 'none'),
                  opacity: inFilter ? 1 : 0.15,
                  transform: isSelected || isHovered ? 'scale(1.14)' : 'scale(1)',
                }}
                onClick={() => setSelectedSkill(isSelected ? null : skill)}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                title={`${skill.name} • ${skill.level}`}
              >
                {/* Technology Icon */}
                <div className="w-5 h-5 flex items-center justify-center mb-0.5">
                  <IconComp />
                </div>

                {/* Short Skill Label */}
                <span
                  className="text-[10px] font-bold text-center leading-tight px-1 truncate max-w-[60px]"
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    color: isSelected || isHovered ? 'var(--copper)' : textHead,
                  }}
                >
                  {skill.short}
                </span>

                {/* Subtle bottom indicator dot */}
                <span
                  className="w-1.5 h-1.5 rounded-full mt-0.5"
                  style={{
                    backgroundColor: isSelected || isHovered ? 'var(--copper)' : (isDark ? 'rgba(250,245,238,0.25)' : 'rgba(58,39,30,0.25)'),
                  }}
                />
              </div>
            </div>
          )
        })}

        {/* ── Interactive Detail HUD (Bottom Status Bar) ── */}
        <div
          className="absolute bottom-2.5 left-2.5 right-2.5 sm:left-4 sm:right-4 py-2 px-3 sm:px-4 rounded-xl border backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-40 transition-all duration-300"
          style={{
            backgroundColor: isDark ? 'rgba(22,16,12,0.88)' : 'rgba(246,242,235,0.88)',
            borderColor: activeDetail ? 'var(--copper)' : borderBase,
          }}
        >
          {activeDetail ? (
            <>
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center p-1" style={{ backgroundColor: surfaceBg }}>
                  {React.createElement(getTechIcon(activeDetail.name))}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold uppercase leading-tight" style={{ fontFamily: "'Syne', sans-serif", color: textHead }}>
                    {activeDetail.name}
                  </h4>
                  <span className="text-[9px] uppercase tracking-wider" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>
                    Category: {activeDetail.cat.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    backgroundColor: 'rgba(217,93,40,0.18)',
                    border: '1px solid var(--copper)',
                    color: 'var(--copper)',
                  }}
                >
                  {activeDetail.level}
                </span>
                {selectedSkill && (
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="text-[10px] uppercase tracking-wider underline hover:text-[--copper] ml-2"
                    style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}
                  >
                    Clear
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-xs" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>
              <span className="material-symbols-outlined text-sm" style={{ color: 'var(--copper)' }}>touch_app</span>
              <span>Hover or tap any bubble to inspect tech proficiencies & domains.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
