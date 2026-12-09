import { personal } from '../data/portfolioData'
import profileImg from '../assets/profile.jpeg'
import resumePdf from '../assets/Darshan_Chauhan_Resume.pdf'

/* ── Reusable social / action pill ── */
function SocialPill({ href, icon, label, download, isDark }) {
  const base = {
    fontFamily: "'Space Mono', monospace",
    fontSize: '0.6875rem',
    letterSpacing: '0.08em',
    backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
    border: `1px solid ${isDark ? 'rgba(250,245,238,0.15)' : 'rgba(58,39,30,0.15)'}`,
    color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)',
  }
  return (
    <a
      href={href}
      target={!download && href !== '#' ? '_blank' : undefined}
      rel={!download && href !== '#' ? 'noopener noreferrer' : undefined}
      download={download || undefined}
      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-semibold uppercase tracking-wider shadow-sm transition-all duration-200"
      style={base}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--copper)'; e.currentTarget.style.color = 'var(--copper)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = isDark ? 'rgba(250,245,238,0.15)' : 'rgba(58,39,30,0.15)'; e.currentTarget.style.color = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
    >
      {icon}
      <span>{label}</span>
    </a>
  )
}

/* ── Inline SVG icons ── */
const GithubIcon = () => <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>
const LinkedInIcon = () => <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>

export default function Hero({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  return (
    <section
      className="w-full px-5 md:px-8 lg:px-12 pt-8 md:pt-12 pb-16 md:pb-20 border-b relative overflow-hidden scroll-mt-28"
      style={{
        backgroundColor: isDark ? 'var(--espresso-base)' : 'var(--cream-base)',
        borderColor: isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)',
      }}
      id="top"
    >
      {/* Copper ambient glow */}
      <div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: 'rgba(217,93,40,0.09)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ── Left column: Info & Actions ── */}
          <div className="lg:col-span-7 flex flex-col gap-5">

            {/* Status badge: Open to software engineering opportunities */}
            <div
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full shadow-sm w-fit"
              style={{
                backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
                border: `1px solid ${isDark ? 'rgba(250,245,238,0.10)' : 'rgba(58,39,30,0.12)'}`,
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'var(--copper)' }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: 'var(--copper)' }} />
              </span>
              <span
                className="uppercase text-[11px] font-semibold tracking-wider"
                style={{ fontFamily: "'Space Mono', monospace", color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-muted)' }}
              >
                Open to software engineering opportunities
              </span>
            </div>

            {/* Name block with copper left-rule */}
            <div
              className="flex flex-col gap-3 py-1 pl-4 md:pl-5"
              style={{ borderLeft: '2px solid var(--copper)' }}
            >
              <h1
                className="flex flex-col text-4xl sm:text-5xl md:text-6xl uppercase font-extrabold leading-[0.92] tracking-tighter"
                style={{ fontFamily: "'Syne', sans-serif", letterSpacing: '-0.04em', color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
              >
                <span>Darshan</span>
                <span>Chauhan</span>
              </h1>

              {/* Both bold, new sequence: FULL STACK WEB DEVELOPER · COMPUTER ENGINEERING STUDENT 2027 */}
              <div className="pt-1">
                <p
                  className="text-xs sm:text-sm uppercase tracking-widest font-bold flex flex-wrap items-center gap-x-2 gap-y-1"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  <span style={{ color: 'var(--copper)' }}>
                    FULL STACK WEB DEVELOPER
                  </span>
                  <span style={{ color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-subtle)' }}>·</span>
                  <span style={{ color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}>
                    COMPUTER ENGINEERING STUDENT 2027
                  </span>
                </p>
              </div>
            </div>

            {/* Location tag */}
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm" style={{ color: 'var(--copper)' }}>location_on</span>
              <span
                className="text-xs uppercase tracking-wider"
                style={{ fontFamily: "'Space Mono', monospace", color: isDark ? 'var(--taupe-muted)' : 'var(--espresso-subtle)' }}
              >
                Ahmedabad, Gujarat, India &nbsp;•&nbsp; Remote
              </span>
            </div>

            {/* Professional Summary */}
            <p
              className="text-sm sm:text-[15px] md:text-base max-w-xl leading-relaxed font-normal"
              style={{ fontFamily: "'Manrope', sans-serif", color: isDark ? 'var(--almond-body)' : 'var(--espresso-muted)' }}
            >
              Full Stack Web Developer and Computer Engineering student at{' '}
              <strong
                className="font-bold underline underline-offset-4"
                style={{ color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)', textDecorationColor: 'rgba(217,93,40,0.6)' }}
              >
                VGEC (GTU)
              </strong>
              , building responsive and feature-rich applications using{' '}
              <strong
                className="font-bold"
                style={{ color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
              >
                React, Node.js, Express and MongoDB
              </strong>
              . Experienced in developing{' '}
              <strong
                className="font-bold"
                style={{ color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
              >
                REST APIs, real-time applications, backend systems and Dockerized deployments
              </strong>
              , with a strong foundation in{' '}
              <strong
                className="font-bold"
                style={{ color: isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)' }}
              >
                software engineering principles, backend architecture, database management, Java and problem-solving
              </strong>
              .
            </p>

            {/* Social pills row (YouTube removed per request) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <SocialPill
                href={resumePdf}
                icon={<span className="material-symbols-outlined text-[15px]" style={{ color: 'var(--copper)' }}>description</span>}
                label="View Resume"
                isDark={isDark}
              />
              <SocialPill
                href={personal.github}
                icon={<span style={{ color: 'var(--copper)' }}><GithubIcon /></span>}
                label="GitHub"
                isDark={isDark}
              />
              <SocialPill
                href={personal.linkedin}
                icon={<span style={{ color: 'var(--copper)' }}><LinkedInIcon /></span>}
                label="LinkedIn"
                isDark={isDark}
              />
            </div>

          </div>

          {/* ── Right column: Profile Photo (Increased size, cleanly aligned, boundary only) ── */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div
              className="w-full max-w-[400px] sm:max-w-[430px] rounded-2xl p-2.5 shadow-2xl relative group transition-all duration-300"
              style={{
                backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
                border: `1px solid ${isDark ? 'rgba(250,245,238,0.12)' : 'rgba(58,39,30,0.14)'}`,
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(217,93,40,0.5)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = isDark ? 'rgba(250,245,238,0.12)' : 'rgba(58,39,30,0.14)'}
            >
              {/* Photo Frame only (tags and bottom labels removed per request) */}
              <div
                className="relative overflow-hidden rounded-xl"
                style={{
                  aspectRatio: '3/4',
                  backgroundColor: isDark ? 'var(--espresso-card)' : 'var(--cream-card)',
                  border: `1px solid ${isDark ? 'rgba(250,245,238,0.08)' : 'rgba(58,39,30,0.10)'}`,
                }}
              >
                <img
                  src={profileImg}
                  alt="Darshan Chauhan — Full Stack Web Developer"
                  className="w-full h-full object-cover object-top brightness-[0.98] contrast-105 group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
