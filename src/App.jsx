import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  // ── Theme: persisted in localStorage, defaults to 'dark' ──
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') ?? 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = (t) => setTheme(t)

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: theme === 'dark' ? 'var(--espresso-base)' : 'var(--cream-base)',
        color: theme === 'dark' ? 'var(--almond-body)' : 'var(--espresso-body)',
      }}
    >
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="w-full pt-20">
        <Hero theme={theme} />
        <Skills theme={theme} />
        <Projects theme={theme} />
        <Education theme={theme} />
        <Experience theme={theme} />
        <Contact theme={theme} />
      </main>
      <Footer theme={theme} />
    </div>
  )
}

export default App
