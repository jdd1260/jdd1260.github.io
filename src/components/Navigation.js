import React, { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa'

const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const saved =
      typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches

    const initial = saved || (prefersDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', next)
    }
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav id="nav-wrap" aria-label="Primary navigation">
      <div className="nav-inner">
        <a className="nav-brand" href="#home" onClick={closeMenu}>
          Joel Detweiler
        </a>

        <ul id="nav" className={menuOpen ? 'nav open' : 'nav'}>
          <li className="current">
            <a className="smoothscroll" href="#home" onClick={closeMenu}>
              Home
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#about" onClick={closeMenu}>
              About
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#resume" onClick={closeMenu}>
              Resume
            </a>
          </li>
          <li>
            <a className="smoothscroll" href="#portfolio" onClick={closeMenu}>
              Projects
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navigation
