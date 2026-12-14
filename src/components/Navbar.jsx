import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../context/useAuth.js'
import './Navbar.css'

const linkStyle = ({ isActive }) => ({
  fontWeight: 700,
  fontSize: '15px',
  color: isActive ? 'var(--ion)' : 'var(--slate)',
  padding: '8px 4px',
  borderBottom: isActive
    ? '2px solid var(--ion)'
    : '2px solid transparent',
})

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function closeMenu() { setMenuOpen(false) }
  function handleLogout() { logout(); closeMenu(); navigate('/home') }

  return (
    <header className="site-header">
      <nav className="site-nav wrap" aria-label="Main navigation">
        <NavLink to="/home" className="site-brand" onClick={closeMenu}>
          <span className="brand-mark">✦</span><span>Echoes <strong>of Cosmos</strong></span>
        </NavLink>
        <button className="nav-menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? '×' : '☰'}</button>
        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <NavLink to="/home" style={linkStyle} end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/dashboard" style={linkStyle} onClick={closeMenu}>
            Explorer Dashboard
          </NavLink>

          <NavLink to="/cosmic-words" style={linkStyle} onClick={closeMenu}>
            Cosmic Words
          </NavLink>

          <NavLink to="/nasa" style={linkStyle} onClick={closeMenu}>
            NASA Discoveries
          </NavLink>

          <NavLink to="/planets" style={linkStyle} onClick={closeMenu}>
            Planets Exploration
          </NavLink>

          <NavLink to="/planet-comparison" style={linkStyle} onClick={closeMenu}>
            Planet Showdown
          </NavLink>

          <NavLink to="/build-rocket" style={linkStyle} onClick={closeMenu}>
            Build a Rocket
          </NavLink>

          <NavLink to="/badges" style={linkStyle} onClick={closeMenu}>
            Mission Badges
          </NavLink>
          {user
            ? <button className="nav-logout" type="button" onClick={handleLogout}>Log out</button>
            : <NavLink className="nav-login" to="/login" onClick={closeMenu}>Log in</NavLink>}
        </div>
      </nav>
    </header>
  )
}
