import { useState } from 'react'
import planetImages from '../data/planetImages.js'
import './PlanetComparison.css'

// NASA planetary fact sheet values; moon counts follow NASA Space Place (2026).
const planets = [
  { name: 'Mercury', diameter: 4879, distance: 57.9, moons: 0, temperature: 167, day: 4222.6, type: 'Terrestrial planet', fact: 'Mercury has water ice in some permanently shadowed polar craters.', color: '#b6a99c' },
  { name: 'Venus', diameter: 12104, distance: 108.2, moons: 0, temperature: 464, day: 2802, type: 'Terrestrial planet', fact: 'Venus is the hottest planet, even though Mercury is closer to the Sun.', color: '#e8b869' },
  { name: 'Earth', diameter: 12756, distance: 149.6, moons: 1, temperature: 15, day: 24, type: 'Terrestrial planet', fact: 'Earth is the only world currently known to support life.', color: '#4c9aff' },
  { name: 'Mars', diameter: 6792, distance: 228, moons: 2, temperature: -65, day: 24.7, type: 'Terrestrial planet', fact: 'Olympus Mons on Mars is the tallest volcano known in the solar system.', color: '#e77b5c' },
  { name: 'Jupiter', diameter: 142984, distance: 778.5, moons: 115, temperature: -110, day: 9.9, type: 'Gas giant', fact: 'Jupiter’s moon Ganymede is larger than the planet Mercury.', color: '#d8a879' },
  { name: 'Saturn', diameter: 120536, distance: 1432, moons: 293, temperature: -140, day: 10.7, type: 'Gas giant', fact: 'Saturn’s rings are wide, bright and made mostly of icy particles.', color: '#e8d18e' },
  { name: 'Uranus', diameter: 51118, distance: 2867, moons: 29, temperature: -195, day: 17.2, type: 'Ice giant', fact: 'Uranus rotates on its side, with an axial tilt of about 98 degrees.', color: '#8ad9df' },
  { name: 'Neptune', diameter: 49528, distance: 4515, moons: 16, temperature: -200, day: 16.1, type: 'Ice giant', fact: 'Neptune has some of the fastest winds measured in the solar system.', color: '#597cf5' },
]

function getPlanet(name) {
  return planets.find((planet) => planet.name === name)
}

function getHighlight(first, second, property, label, higherIsMore) {
  const firstValue = first[property]
  const secondValue = second[property]
  if (firstValue === secondValue) return `${label}: ${first.name} and ${second.name} are tied.`
  const winner = higherIsMore
    ? (firstValue > secondValue ? first : second)
    : (firstValue < secondValue ? first : second)
  return `${label}: ${winner.name}.`
}

function PlanetCard({ planet, side }) {
  const image = planetImages[planet.name.toLowerCase()]
  return (
    <article className="comparison-planet-card" style={{ '--comparison-color': planet.color }}>
      <div className="comparison-planet-image">
        <img src={image.src} alt={`${planet.name}, ${image.credit}`} onError={(event) => { event.currentTarget.hidden = true }} />
      </div>
      <p className="comparison-side-label">{side} PLANET</p>
      <h2>{planet.name}</h2>
      <dl className="comparison-stats">
        <div><dt>Diameter</dt><dd>{planet.diameter.toLocaleString()} km</dd></div>
        <div><dt>Distance from Sun</dt><dd>{planet.distance.toLocaleString()} million km</dd></div>
        <div><dt>Known moons</dt><dd>{planet.moons}</dd></div>
        <div><dt>Average temperature</dt><dd>{planet.temperature}°C</dd></div>
        <div><dt>Length of day</dt><dd>{planet.day.toLocaleString()} hours</dd></div>
        <div><dt>Planet type</dt><dd>{planet.type}</dd></div>
      </dl>
      <p className="comparison-fact"><span>✦ Fun fact</span>{planet.fact}</p>
      <small className="comparison-credit">Image: {image.credit}</small>
    </article>
  )
}

export default function PlanetComparison() {
  const [firstName, setFirstName] = useState('')
  const [secondName, setSecondName] = useState('')
  const [compared, setCompared] = useState(false)
  const first = getPlanet(firstName)
  const second = getPlanet(secondName)
  const canCompare = first && second && firstName !== secondName

  function updatePlanet(setName, value) {
    setName(value)
  }

  return (
    <main className="planet-comparison-page">
      <header className="comparison-heading">
        <p className="comparison-eyebrow">COSMIC FACE-OFF</p>
        <h1>Planet Showdown <span aria-hidden="true">⚡</span></h1>
        <p>Two planets. One universe. Discover the differences!</p>
      </header>

      <section className="comparison-picker" aria-label="Choose planets to compare">
        <label>
          <span>Select First Planet</span>
          <select value={firstName} onChange={(event) => updatePlanet(setFirstName, event.target.value)}>
            <option value="">Choose a planet</option>
            {planets.map((planet) => <option key={planet.name} value={planet.name} disabled={planet.name === secondName}>{planet.name}</option>)}
          </select>
        </label>
        <span className="comparison-versus" aria-hidden="true">VS</span>
        <label>
          <span>Select Second Planet</span>
          <select value={secondName} onChange={(event) => updatePlanet(setSecondName, event.target.value)}>
            <option value="">Choose a planet</option>
            {planets.map((planet) => <option key={planet.name} value={planet.name} disabled={planet.name === firstName}>{planet.name}</option>)}
          </select>
        </label>
        <button className="comparison-button" type="button" disabled={!canCompare} onClick={() => setCompared(true)}>Compare Planets ✨</button>
      </section>

      {!canCompare && <p className="comparison-prompt" role="status">Choose two different planets to start your showdown.</p>}

      {canCompare && compared && (
        <section className="comparison-results" aria-live="polite">
          <div className="comparison-cards">
            <PlanetCard planet={first} side="FIRST" />
            <PlanetCard planet={second} side="SECOND" />
          </div>
          <section className="comparison-highlights" aria-labelledby="comparison-highlights-title">
            <p className="comparison-eyebrow">THE COSMIC SCORECARD</p>
            <h2 id="comparison-highlights-title">Here’s how they compare</h2>
            <div className="highlight-list">
              <p>📏 {getHighlight(first, second, 'diameter', 'Bigger planet', true)}</p>
              <p>🌙 {getHighlight(first, second, 'moons', 'More known moons', true)}</p>
              <p>🌡️ {getHighlight(first, second, 'temperature', 'Hotter planet', true)}</p>
            </div>
          </section>
          <section className="comparison-did-you-know">
            <span aria-hidden="true">💡</span>
            <div><p className="comparison-eyebrow">DID YOU KNOW?</p><h2>Two worlds, two surprises</h2>
              <p><strong>{first.name}:</strong> {first.fact}</p>
              <p><strong>{second.name}:</strong> {second.fact}</p>
            </div>
          </section>
          <p className="comparison-source">Measurements: <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noreferrer">NASA Planetary Fact Sheet</a>. Moon counts: <a href="https://spaceplace.nasa.gov/how-many-moons/en/" target="_blank" rel="noreferrer">NASA Space Place (2026)</a>.</p>
        </section>
      )}
    </main>
  )
}
