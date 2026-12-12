import { ArrowUpRight, Menu, Moon, ShieldCheck, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('forgeflow_theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('forgeflow_theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="ForgeFlow home">
          <span className="brand-mark"><span /></span>
          <span>forgeflow<span className="brand-dot">.</span></span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a href="#capabilities" onClick={() => setMenuOpen(false)}>Capabilities</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
          <button className="nav-cta mobile-only" onClick={scrollToContact}>Start a project <ArrowUpRight size={15} /></button>
        </nav>

        <div className="header-actions">
          <button className="icon-button" onClick={() => setDarkMode((value) => !value)} aria-label="Toggle color theme">
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="admin-link" href="/admin/login"><ShieldCheck size={14} /> Admin</a>
          <button className="nav-cta desktop-only" onClick={scrollToContact}>Start a project <ArrowUpRight size={15} /></button>
          <button className="menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
