import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner wrap">
        <div className="footer-brand"><span className="footer-mark">✦</span><div><strong>Echoes of Cosmos</strong><p>Curiosity is your launchpad.</p></div></div>
        <nav aria-label="Footer navigation"><Link to="/home">Home</Link><Link to="/planets">Solar System</Link><Link to="/planet-comparison">Planet Showdown</Link><Link to="/cosmic-words">Cosmic Words</Link><Link to="/build-rocket">Rocket Launch</Link><Link to="/badges">Mission Badges</Link><Link to="/dashboard">Explorer Dashboard</Link></nav>
        <p className="footer-note">A learning adventure made for the next generation of explorers.</p>
      </div>
    </footer>
  )
}
