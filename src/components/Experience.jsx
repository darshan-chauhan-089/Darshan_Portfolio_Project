/* Experience.jsx — Section 02
   Covers Positions of Responsibility & Certifications / Technical Development
*/

const POSITIONS = [
  {
    id:       'ieee',
    period:   'Jul 2025 – Jan 2026',
    role:     'Web Master & Core Member',
    org:      'IEEE Student Branch, VGEC',
    location: '',
    type:     'Position of Responsibility',
    icon:     'groups',
    certUrl:  'https://drive.google.com/file/d/1qM0Xb-sxp-4TrokkX4CDzEzniP1sdNoh/view?usp=sharing',
    desc:     'Organized technical and non-technical events including FRESHCODE, Treasure Hunt, Pitcher Perfect, and industrial visits. Coordinated event execution and collaborated with teams to boost student engagement and campus tech culture.',
    tags:     ['Event Leadership', 'Web & Tech Ops', 'Team Coordination'],
  },
]

const CERTIFICATIONS = [
  {
    id:          'nptel-algo',
    period:      'Jul 2025 – Oct 2025',
    role:        'Introduction to Algorithms and Analysis',
    org:         'NPTEL · IIT Kharagpur',
    location:    '12 Weeks Course',
    type:        'NPTEL Elite · Top 1%',
    achievement: '87% · Elite · Top 1%',
    isTopRank:   true,
    icon:        'account_tree',
    certUrl:     'https://drive.google.com/file/d/1xKT-WCy-7mjKlJFBValQYo_4iPAecgkl/view?usp=sharing',
    desc:        'Completed a rigorous 12-week NPTEL course covering algorithm design and analysis, data structures, computational complexity and problem-solving techniques, achieving an Elite certification with a Top 1% ranking and an overall score of 87%.',
    tags:        ['Algorithms', 'Data Structures', 'Complexity Analysis', 'Problem Solving'],
  },
  {
    id:          'nptel-python',
    period:      'Jul 2025 – Aug 2025',
    role:        'Python for Data Science',
    org:         'NPTEL · IIT Madras',
    location:    'NPTEL Online Course',
    type:        'NPTEL Elite',
    achievement: '76% · Elite',
    isTopRank:   false,
    icon:        'analytics',
    certUrl:     'https://drive.google.com/file/d/1RVyOaPWL3Gdo5mhj9E6uOBWyf9IvpmbP/view?usp=sharing',
    desc:        'Successfully completed the NPTEL Python for Data Science course, developing a foundation in Python programming, data manipulation, analytical workflows and data science fundamentals, earning an Elite certification with a score of 76%.',
    tags:        ['Python', 'NumPy', 'Pandas', 'Data Science', 'Data Analysis'],
  },
  {
    id:          'azure-cert',
    period:      '2024',
    role:        'Microsoft Certified: Azure Cloud Experience',
    org:         'Microsoft Certified · Cloud Computing',
    location:    'Cloud Certification',
    type:        'Cloud Architecture & Security',
    achievement: 'Microsoft Certified',
    isTopRank:   false,
    icon:        'cloud',
    certUrl:     'https://drive.google.com/file/d/1pNCTiK73qaPHfKhNfF81oeqOFCANACPx/view?usp=sharing',
    desc:        'Earned Microsoft Azure certification, building foundational and practical competence in cloud architecture, compute instances, virtual networks, Azure App Services, Blob storage, resource management, and cloud security / IAM fundamentals.',
    tags:        ['Microsoft Azure', 'Cloud Architecture', 'IAM & Security', 'Cloud Deployment'],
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

function EntryRow({ entry, index, isDark }) {
  const isFirst    = index === 0
  const cardBg     = isDark ? 'var(--espresso-card)'     : 'var(--cream-card)'
  const borderDiv  = isDark ? 'rgba(250,245,238,0.10)'   : 'rgba(58,39,30,0.12)'
  const textHead   = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)'
  const textMuted  = isDark ? 'var(--almond-body)'       : 'var(--espresso-muted)'
  const textSubtle = isDark ? 'var(--taupe-muted)'       : 'var(--espresso-subtle)'

  return (
    <div
      className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start px-4 rounded-lg transition-colors duration-200 group"
      style={!isFirst ? { borderTop: `1px solid ${borderDiv}` } : {}}
      onMouseEnter={e => e.currentTarget.style.backgroundColor = isDark ? 'rgba(32,23,18,0.60)' : 'rgba(246,242,235,0.70)'}
      onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
    >
      {/* Left: metadata */}
      <div className="lg:col-span-4 flex flex-col gap-2">

        {/* Period */}
        <span
          className="text-xs uppercase tracking-widest font-bold"
          style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
        >
          {entry.period}
        </span>

        {/* Role / Title */}
        <h3
          className="text-xl md:text-2xl font-bold leading-tight transition-colors group-hover:text-[--copper]"
          style={{ fontFamily: "'Syne', sans-serif", color: textHead }}
        >
          {entry.role}
        </h3>

        {/* Provider / Institution */}
        <span
          className="text-sm uppercase tracking-wider font-semibold"
          style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
        >
          {entry.org}
        </span>

        {/* Location / Meta (if present) */}
        {entry.location && (
          <span
            className="text-xs uppercase tracking-wider"
            style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}
          >
            {entry.location}
          </span>
        )}

        {/* Prominent Achievement Badge (NPTEL Score / Elite / Top 1%) */}
        {entry.achievement && (
          <div className="pt-1">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm"
              style={{
                fontFamily: "'Space Mono', monospace",
                backgroundColor: entry.isTopRank ? 'rgba(217,93,40,0.22)' : 'rgba(217,93,40,0.12)',
                border: `1px solid ${entry.isTopRank ? 'var(--copper)' : 'rgba(217,93,40,0.40)'}`,
                color: 'var(--copper)',
                boxShadow: entry.isTopRank ? '0 0 12px rgba(217,93,40,0.25)' : 'none',
              }}
            >
              <span className="material-symbols-outlined text-[15px]" style={{ color: 'var(--copper)' }}>
                {entry.isTopRank ? 'military_tech' : 'verified'}
              </span>
              <span>{entry.achievement}</span>
            </span>
          </div>
        )}
      </div>

      {/* Right: description + technical tags */}
      <div className="lg:col-span-8 flex flex-col gap-3">
        <p
          className="text-base leading-relaxed"
          style={{ fontFamily: "'Manrope', sans-serif", color: textMuted }}
        >
          {entry.desc}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag, j) => (
              <span
                key={j}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  backgroundColor: cardBg,
                  border: `1px solid ${isDark ? 'rgba(250,245,238,0.12)' : 'rgba(58,39,30,0.15)'}`,
                  color: textHead,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {entry.certUrl && (
            <a
              href={entry.certUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shrink-0"
              style={{
                fontFamily: "'Space Mono', monospace",
                backgroundColor: isDark ? 'rgba(217,93,40,0.14)' : 'rgba(217,93,40,0.10)',
                border: '1px solid rgba(217,93,40,0.45)',
                color: 'var(--copper)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'var(--copper)'
                e.currentTarget.style.color = '#ffffff'
                e.currentTarget.style.boxShadow = '0 0 14px rgba(217,93,40,0.35)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(217,93,40,0.14)' : 'rgba(217,93,40,0.10)'
                e.currentTarget.style.color = 'var(--copper)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <span className="material-symbols-outlined text-sm">workspace_premium</span>
              <span>View Certificate</span>
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Experience({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  const SubLabel = ({ label, icon }) => (
    <div
      className="flex items-center gap-3 py-3 px-4 rounded-lg mb-1"
      style={{ backgroundColor: isDark ? 'rgba(217,93,40,0.08)' : 'rgba(217,93,40,0.06)', border: `1px solid rgba(217,93,40,0.20)` }}
    >
      <span className="material-symbols-outlined text-sm" style={{ color: 'var(--copper)' }}>{icon || 'bookmark'}</span>
      <span
        className="text-xs font-bold uppercase tracking-widest"
        style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
      >
        {label}
      </span>
    </div>
  )

  return (
    <section
      className="w-full pt-16 sm:pt-20 pb-16 border-b transition-colors duration-300 scroll-mt-20 relative"
      style={{
        backgroundColor: isDark ? 'var(--espresso-base)' : 'var(--cream-base)',
        borderColor: isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)',
      }}
      id="certifications"
    >
      {/* Anchor alias for #experience */}
      <div id="experience" className="absolute -top-20 pointer-events-none" />

      <div className="w-full px-5 md:px-8 lg:px-16 max-w-6xl mx-auto">
        <SectionHeader
          index="04"
          title="Certifications & Experience"
          isDark={isDark}
        />

        {/* Positions of Responsibility */}
        <div className="mb-10">
          <SubLabel label="Positions of Responsibility" icon="groups" />
          <div
            style={{
              borderTop: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}`,
              borderBottom: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}`,
            }}
          >
            {POSITIONS.map((entry, i) => (
              <EntryRow key={entry.id} entry={entry} index={i} isDark={isDark} />
            ))}
          </div>
        </div>

        {/* Certifications & Technical Development */}
        <div>
          <SubLabel label="Certifications & Technical Development" icon="workspace_premium" />
          <div
            style={{
              borderTop: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}`,
              borderBottom: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}`,
            }}
          >
            {CERTIFICATIONS.map((entry, i) => (
              <EntryRow key={entry.id} entry={entry} index={i} isDark={isDark} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
