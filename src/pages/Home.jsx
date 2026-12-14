import { useState } from 'react'
import { Link } from 'react-router-dom'
import FAQSection from '../components/FAQSection.jsx'
import ReviewSection from '../components/ReviewSection.jsx'
import SpaceMissionGenerator from '../components/SpaceMissionGenerator.jsx'
import facts from '../data/facts.js'
import missions from '../data/missions.js'
import planetImages from '../data/planetImages.js'
import './Home.css'

const planets = [
  ['Mercury', '☄️', 'Closest to the Sun'], ['Venus', '🟡', 'A world of thick clouds'], ['Earth', '🌍', 'Our blue home'], ['Mars', '🔴', 'The red planet'],
  ['Jupiter', '🟠', 'King of the planets'], ['Saturn', '🪐', 'The ringed giant'], ['Uranus', '🩵', 'An ice giant'], ['Neptune', '🔵', 'The distant blue world'],
]

export default function Home() {
  const [factOffset, setFactOffset] = useState(0)
  const visibleFacts = Array.from({ length: Math.min(3, facts.length) }, (_, index) => facts[(factOffset + index) % facts.length])

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <p className="hero-kicker"><span /> YOUR SPACE EXPLORATION CLUB</p>
            <h1>Your Universe.<br /><em>Your Mission.</em><br />Your Adventure!</h1>
            <p className="hero-subtitle">Build a spacecraft, visit extraordinary worlds, and learn the science behind every discovery. Your next great mission starts here.</p>
            <div className="hero-actions"><Link to="/build-rocket" className="btn btn-primary start-mission-button">Start Your Mission <span>↗</span></Link><a href="#solar-system" className="hero-secondary-link">Meet the Solar System <span>↓</span></a></div>
            <div className="hero-proof"><span>8 planets to explore</span><i /> <span>missions made for curious minds</span></div>
          </div>
            <div className="hero-art" role="img" aria-label="An animated rocket flying among planets">
            <div className="hero-orbit hero-orbit-one"><span className="hero-orbit-planet earth-orb" /></div>
            <div className="hero-orbit hero-orbit-two"><span className="hero-orbit-planet saturn-orb"><img src={planetImages.saturn.src} alt="" /></span></div>
            <span className="hero-mini-star star-a">✦</span><span className="hero-mini-star star-b">✧</span><span className="hero-mini-star star-c">✦</span>
            <span className="hero-planet-large"><img src={planetImages.earth.src} alt="" fetchPriority="high" /></span>
            <span className="hero-art-caption">FLIGHT PATH · 01</span>
          </div>
        </div>
        <div className="hero-bottom-glow" />
      </section>

      <section className="home-section solar-intro wrap" id="solar-system">
        <div className="section-intro-row"><div><p className="eyebrow">A NEIGHBOURHOOD OF WONDERS</p><h2>Meet our Solar System</h2><p>Eight unique worlds, one bright star, and endless things to discover.</p></div><Link to="/planets" className="section-link">Explore every planet <span>→</span></Link></div>
        <div className="planet-strip">{planets.map(([name, icon, detail], index) => <Link to={`/planets/${name.toLowerCase()}`} className="planet-strip-card" key={name}><span className={`planet-strip-orb strip-orb-${index}`}><span aria-hidden="true">{icon}</span><img src={planetImages[name.toLowerCase()].src} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true }} /></span><strong>{name}</strong><small>{detail}</small></Link>)}</div>
      </section>

      <section className="home-section mission-highlights">
        <div className="wrap">
          <div className="section-intro-row"><div><p className="eyebrow">MISSION CONTROL</p><h2>Choose your next adventure</h2><p>Build your rocket, take on a challenge, and earn your place among the stars.</p></div><Link to="/dashboard" className="section-link">Open Explorer Dashboard <span>→</span></Link></div>
          <div className="mission-highlight-grid">{missions.slice(0, 3).map((mission) => <article className="mission-highlight-card" key={mission.id}><div className="mission-highlight-top"><span>{mission.icon}</span><small>LEVEL {mission.level} · {mission.difficulty}</small></div><h3>{mission.title}</h3><p>{mission.brief}</p><div className="mission-highlight-bottom"><span>✦ {mission.points} star points</span><Link to="/build-rocket" aria-label={`Start ${mission.title}`}>Launch ↗</Link></div></article>)}</div>
        </div>
      </section>

      <section className="home-section learning-section wrap" id="space-activities">
        <div className="section-intro-row"><div><p className="eyebrow">PLAY · LEARN · DISCOVER</p><h2>Your Cosmic Activity Deck</h2><p>Play a quick space word game, uncover a new fact, or explore NASA’s astronomy picture.</p></div></div>
        <div className="activity-grid">
          <Link className="learning-card learning-words" to="/cosmic-words"><span>🌠</span><p className="eyebrow">COSMIC WORDS</p><h3>Unscramble space words</h3><p>Put mixed-up planet names and space words back in orbit.</p><b>Play Cosmic Words →</b></Link>
        </div>
        <div className="learning-grid">
          <div className="learning-card learning-facts"><div className="learning-facts-heading"><span>💡</span><p className="eyebrow">COSMIC QUICK FACT</p><button type="button" onClick={() => setFactOffset((current) => (current + 1) % facts.length)} aria-label="Show another space fact">↻</button></div><p className="quick-fact-text">{visibleFacts[0]?.text}</p><small>Tap the refresh icon for another fact.</small></div>
          <Link className="learning-card learning-nasa" to="/nasa"><span>🌌</span><p className="eyebrow">NASA DISCOVERIES</p><h3>Look deeper into the universe</h3><p>See the astronomy picture and story of the day.</p><b>See today’s discovery →</b></Link>
        </div>
      </section>

      <section className="home-section wrap home-facts-section">
        <div className="section-intro-row"><div><p className="eyebrow">A FEW MORE COSMIC SECRETS</p><h2>Did you know?</h2></div></div>
        <div className="home-fact-grid">{visibleFacts.map((fact) => <button className="home-fact-card" key={fact.id} onClick={() => setFactOffset((current) => (current + 1) % facts.length)}><span>✦</span><p>{fact.text}</p><small>Tap to shuffle facts</small></button>)}</div>
      </section>

      <SpaceMissionGenerator />
      <ReviewSection />
      <FAQSection />
    </main>
  )
}
