import { useEffect, useState } from 'react'
import { ArrowDownToLine, Menu, Moon, Sun, X } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('portfolio-theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)
  const cvAvailable = Boolean(portfolio.links.cv)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Abdul Rahuf, home">
          <span className="brand-mark">AR</span>
          <span className="brand-name">abdulrahuf<span>.</span></span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`nav-content${menuOpen ? ' nav-content-open' : ''}`} id="primary-navigation">
          <div className="nav-links">
            {portfolio.navigation.map((item) => {
              const section = item.href.slice(1)
              return (
                <a
                  className={`nav-link${activeSection === section ? ' nav-link-active' : ''}`}
                  href={item.href}
                  key={item.href}
                  onClick={closeMenu}
                  aria-current={activeSection === section ? 'location' : undefined}
                >
                  {item.label}
                </a>
              )
            })}
          </div>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            aria-pressed={theme === 'dark'}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          {cvAvailable ? (
            <a className="button button-small button-outline" href={portfolio.links.cv} download>
              <ArrowDownToLine size={15} /> Download CV
            </a>
          ) : (
            <button
              className="button button-small button-outline button-unavailable"
              type="button"
              disabled
              title="Add a CV file in portfolioData.js to enable this button"
            >
              <ArrowDownToLine size={15} /> CV unavailable
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
