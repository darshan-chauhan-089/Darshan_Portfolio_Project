import { useState } from 'react'
import { personal, contact } from '../data/portfolioData'

export default function Contact({ theme = 'dark' }) {
  const isDark = theme === 'dark'
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [activeSubject, setActiveSubject] = useState(contact.subjects[0])
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState({ type: '', text: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const buildMailtoHref = () => {
    const subjectLine = encodeURIComponent(`[Portfolio] ${activeSubject || 'Inquiry'} from ${form.name}`)
    const bodyContent = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nSubject: ${activeSubject}\n\nMessage:\n${form.message}`)
    return `mailto:${personal.email}?subject=${subjectLine}&body=${bodyContent}`
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (sending) return

    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personal.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          _subject: `[Portfolio] ${activeSubject} — from ${form.name}`,
          inquiry_type: activeSubject,
          message: form.message,
        }),
      })

      const data = await response.json()

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus({
          type: 'success',
          text: `Message sent directly to ${personal.email}!`,
        })
        setForm({ name: '', email: '', message: '' })
      } else {
        throw new Error(data.message || 'Unable to send via FormSubmit')
      }
    } catch {
      setStatus({
        type: 'fallback',
        text: 'Could not reach mail relay. Opening your email client...',
      })
      window.location.href = buildMailtoHref()
    } finally {
      setSending(false)
    }
  }

  const cardBg     = isDark ? 'var(--espresso-card)'     : 'var(--cream-card)'
  const surfaceBg  = isDark ? 'var(--espresso-surface)'  : 'var(--cream-surface)'
  const borderBase = isDark ? 'rgba(250,245,238,0.10)'   : 'rgba(58,39,30,0.12)'
  const textHead   = isDark ? 'var(--offwhite-headline)' : 'var(--espresso-headline)'
  const textMuted  = isDark ? 'var(--almond-body)'       : 'var(--espresso-muted)'
  const textSubtle = isDark ? 'var(--taupe-muted)'       : 'var(--espresso-subtle)'

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    backgroundColor: surfaceBg,
    border: `1px solid ${borderBase}`,
    color: textHead,
    fontFamily: "'Manrope', sans-serif",
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 200ms ease',
  }

  return (
    <section
      className="w-full pt-16 sm:pt-20 pb-16 border-b transition-colors duration-300 scroll-mt-20"
      style={{
        backgroundColor: isDark ? 'var(--espresso-surface)' : 'var(--cream-surface)',
        borderColor: borderBase,
      }}
      id="contact"
    >
      <div className="w-full px-5 md:px-8 lg:px-16 max-w-6xl mx-auto">
        {/* Header */}
        <div
          className="flex items-center justify-between pb-4 sm:pb-6 mb-6 sm:mb-8"
          style={{ borderBottom: `1px solid ${borderBase}` }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
            >
              [ 05 ]
            </span>
            <h2
              className="text-3xl font-bold uppercase"
              style={{ fontFamily: "'Syne', sans-serif", letterSpacing: '-0.02em', color: textHead }}
            >
              Contact
            </h2>
          </div>
          <span
            className="text-xs uppercase tracking-wider hidden sm:block"
            style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}
          >
            Get In Touch
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: copy */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ fontFamily: "'Syne', sans-serif", letterSpacing: '-0.02em', color: textHead }}
            >
              {contact.heading}
            </h3>
            <p className="text-base leading-relaxed" style={{ fontFamily: "'Manrope', sans-serif", color: textMuted }}>
              {contact.subtext}
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2.5 text-sm font-bold uppercase transition-colors"
                style={{ fontFamily: "'Space Mono', monospace", color: 'var(--copper)' }}
              >
                <span className="material-symbols-outlined text-base">mail</span>
                {personal.email}
              </a>
              <span className="inline-flex items-center gap-2.5 text-sm uppercase" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>
                <span className="material-symbols-outlined text-base">location_on</span>
                {personal.location}
              </span>
            </div>
          </div>

          {/* Right: form */}
          <form className="lg:col-span-7 flex flex-col gap-5 p-6 sm:p-8 rounded-xl shadow-sm" style={{ backgroundColor: cardBg, border: `1px solid ${borderBase}` }} onSubmit={handleSubmit}>
            {/* Subject pills */}
            <div>
              <label className="text-xs uppercase tracking-wider mb-2.5 block font-semibold" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>
                Subject / Inquiry Type
              </label>
              <div className="flex flex-wrap gap-2">
                {contact.subjects.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setActiveSubject(s)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all"
                    style={{
                      fontFamily: "'Space Mono', monospace",
                      backgroundColor: activeSubject === s ? 'rgba(217,93,40,0.18)' : surfaceBg,
                      border: activeSubject === s ? '1px solid var(--copper)' : `1px solid ${borderBase}`,
                      color: activeSubject === s ? 'var(--copper)' : textMuted,
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--copper)'}
                  onBlur={e => e.target.style.borderColor = borderBase}
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--copper)'}
                  onBlur={e => e.target.style.borderColor = borderBase}
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="text-xs uppercase tracking-wider mb-1.5 block" style={{ fontFamily: "'Space Mono', monospace", color: textSubtle }}>Message</label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your role, project, or opportunity..."
                style={{ ...inputStyle, resize: 'vertical', minHeight: '110px' }}
                onFocus={e => e.target.style.borderColor = 'var(--copper)'}
                onBlur={e => e.target.style.borderColor = borderBase}
                required
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold uppercase tracking-wider text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.8125rem', backgroundColor: 'var(--copper)' }}
                onMouseEnter={e => { if (!sending) { e.currentTarget.style.backgroundColor = 'var(--copper-hover)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(217,93,40,0.4)' } }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--copper)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <span>{sending ? 'Sending...' : 'Send Message'}</span>
                <span className="material-symbols-outlined text-base">{sending ? 'hourglass_top' : 'send'}</span>
              </button>

              {status.text && (
                <div className="flex items-center gap-2 text-xs font-semibold" style={{ fontFamily: "'Space Mono', monospace", color: status.type === 'success' ? '#4ade80' : 'var(--copper)' }}>
                  <span className="material-symbols-outlined text-sm">
                    {status.type === 'success' ? 'check_circle' : 'info'}
                  </span>
                  <span>{status.text}</span>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
