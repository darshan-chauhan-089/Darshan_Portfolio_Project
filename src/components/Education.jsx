/* Education.jsx — Section 01
   Design: Atelier Technologist / DESIGN.md
*/

const EDUCATION = [
  {
    id:        'edu-vgec',
    period:    'Aug 2023 — Mar 2027',
    type:      'Undergraduate Degree · In Progress',
    location:  'Ahmedabad, Gujarat, India',
    degree:    'B.E. in Computer Engineering',
    school:    'Vishwakarma Government Engineering College (VGEC)',
    university:'Gujarat Technological University (GTU)',
    cgpa:      '7.54',
  },
]

function SectionHeader({ index, title, isDark }) {
  return (
    <div
      className="flex items-center justify-between pb-8 mb-12"
      style={{ borderBottom: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}` }}
    >
      <div className="flex items-center gap-3">
        <span
          className="text-xs font-bold uppercase tracking-widest"
          style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
        >
          [ {index} ]
        </span>
        <h2
          className="text-3xl font-bold uppercase"
          style={{ fontFamily: "'Syne', sans-serif", letterSpacing: '-0.02em', color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
        >
          {title}
        </h2>
      </div>
    </div>
  )
}

function EduCard({ item, isDark }) {
  const cardBg     = isDark ? 'var(--espresso-card)'    : 'var(--cream-card)'
  const surfaceBg  = isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)'
  const borderBase = isDark ? 'rgba(250,245,238,0.10)'  : 'rgba(58,39,30,0.12)'
  const borderSub  = isDark ? 'rgba(250,245,238,0.08)'  : 'rgba(58,39,30,0.10)'
  const textHead   = isDark ? 'var(--offwhite-headline)': 'var(--espresso-headline)'
  const textMuted  = isDark ? 'var(--almond-body)'      : 'var(--espresso-muted)'
  const textSubtle = isDark ? 'var(--taupe-muted)'      : 'var(--espresso-subtle)'

  return (
    <div className="relative flex flex-col gap-4 group">

      {/* Timeline node */}
      <div className="absolute -left-[30px] sm:-left-[46px] top-1.5 flex items-center justify-center">
        <div
          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-125"
          style={{
            backgroundColor: surfaceBg,
            border: '2px solid var(--copper)',
            boxShadow: '0 0 8px rgba(217,93,40,0.5)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--copper)' }} />
        </div>
      </div>

      {/* Card container */}
      <div
        className="p-6 sm:p-8 rounded-xl shadow-sm flex flex-col gap-6 transition-all duration-300"
        style={{ backgroundColor: cardBg, border: `1px solid ${borderBase}` }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(217,93,40,0.5)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = borderBase}
      >

        {/* Period + type + location row */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4"
          style={{ borderBottom: `1px solid ${borderSub}` }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-white"
              style={{ fontFamily: "'Space Mono', monospace", backgroundColor: 'var(--copper)' }}
            >
              {item.period}
            </span>
            <span
              className="text-xs uppercase tracking-wider font-semibold"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              {item.type}
            </span>
          </div>
          <span
            className="text-xs uppercase tracking-wider"
            style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}
          >
            {item.location}
          </span>
        </div>

        {/* Degree + school + CGPA on the right-hand space */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h3
              className="text-2xl sm:text-3xl font-bold transition-colors group-hover:text-[--copper]"
              style={{ fontFamily: "'Syne', sans-serif", color: textHead }}
            >
              {item.degree}
            </h3>
            <p
              className="text-sm uppercase tracking-wider font-bold"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              {item.school}
            </p>
            <p
              className="text-xs uppercase tracking-wide"
              style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}
            >
              {item.university}
            </p>
          </div>

          {/* CGPA Badge in available right-hand space */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg shrink-0 self-start sm:self-end"
            style={{
              backgroundColor: isDark ? 'rgba(217,93,40,0.15)' : 'rgba(217,93,40,0.08)',
              border: '1px solid rgba(217,93,40,0.35)',
            }}
          >
            <span className="material-symbols-outlined text-sm" style={{ color: 'var(--copper)' }}>grade</span>
            <span
              className="text-xs sm:text-sm font-bold uppercase tracking-wider"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              CGPA {item.cgpa}
            </span>
          </div>
        </div>

        {/* Description */}
        <p
          className="text-base leading-relaxed"
          style={{ fontFamily: "'Manrope', sans-serif", color: textMuted }}
        >
          Pursuing a <strong className="font-bold" style={{ color: textHead }}>B.E. in Computer Engineering</strong> with a strong foundation in <strong className="font-bold" style={{ color: textHead }}>Data Structures & Algorithms, Database Management Systems, Operating Systems and Computer Networks</strong>. Complementing academic knowledge with hands-on development in full-stack web technologies, backend architecture, cloud deployment and software engineering practices. Actively involved in technical communities through IEEE Student Branch and E-Cell.
        </p>

      </div>
    </div>
  )
}

export default function Education({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  return (
    <section
      className="w-full pt-16 sm:pt-20 pb-16 border-b transition-colors duration-300 scroll-mt-20"
      style={{
        backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
        borderColor: isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)',
      }}
      id="education"
    >
      <div className="w-full px-5 md:px-8 lg:px-16 max-w-6xl mx-auto">
        <SectionHeader index="03" title="Education" isDark={isDark} />

        {/* Timeline container */}
        <div className="relative max-w-4xl mx-auto flex flex-col gap-12 pl-6 sm:pl-10">

          {/* Vertical copper rail */}
          <div
            className="absolute top-4 bottom-4 w-px pointer-events-none"
            style={{
              left: '7px',
              background: 'linear-gradient(to bottom, var(--copper), rgba(217,93,40,0.4), rgba(217,93,40,0.08))',
            }}
          />

          {EDUCATION.map(item => (
            <EduCard key={item.id} item={item} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  )
}
