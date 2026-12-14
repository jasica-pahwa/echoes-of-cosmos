import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPart, removePart, resetRocket as resetRocketState } from '../redux/RocketSlice.js'
import { Link } from 'react-router-dom'
import missions from '../data/missions.js'
import useAuth from '../context/useAuth.js'
import { getProgressKey } from '../utils/progressStorage.js'
import './BuildRocket.css'

const parts = [
  { id: 'nose-pointed', type: 'nose', name: 'Pointed Nose', symbol: '🔺' },
  { id: 'nose-round', type: 'nose', name: 'Rounded Nose', symbol: '🔻' },
  { id: 'body-slim', type: 'body', name: 'Slim Body', symbol: '▯' },
  { id: 'body-wide', type: 'body', name: 'Wide Body', symbol: '▮' },
  { id: 'fins-small', type: 'fins', name: 'Small Fins', symbol: '◀' },
  { id: 'fins-large', type: 'fins', name: 'Large Fins', symbol: '◀◀' },
  { id: 'engine-single', type: 'engine', name: 'Single Engine', symbol: '🔥' },
  { id: 'engine-double', type: 'engine', name: 'Double Engine', symbol: '🔥🔥' },
]

const slots = [
  { type: 'nose', label: 'Nose Cone' },
  { type: 'body', label: 'Rocket Body' },
  { type: 'fins', label: 'Fins' },
  { type: 'engine', label: 'Engine' },
]

const planets = [
  { id: 'mercury', name: 'Mercury', distance: .387, period: .2408, eccentricity: .206, phase: '24deg', diameter: 4881, color: '#aaa6a0', description: 'A small, rocky world closest to the Sun.', fact: 'A year on Mercury lasts just 88 Earth days.' },
  { id: 'venus', name: 'Venus', distance: .723, period: .6152, eccentricity: .007, phase: '196deg', diameter: 12104, color: '#e3b571', description: 'A bright planet wrapped in thick clouds.', fact: 'Venus is the hottest planet in our solar system.' },
  { id: 'earth', name: 'Earth', distance: 1, period: 1, eccentricity: .017, phase: '108deg', diameter: 12742, color: '#438bd8', description: 'Our blue home, with oceans and life.', fact: 'Earth is the only world where life is known to exist.' },
  { id: 'mars', name: 'Mars', distance: 1.524, period: 1.8808, eccentricity: .093, phase: '302deg', diameter: 6779, color: '#e87555', description: 'A rocky desert world with giant volcanoes.', fact: 'Olympus Mons on Mars is the tallest volcano in the solar system.' },
  { id: 'jupiter', name: 'Jupiter', distance: 5.203, period: 11.86, eccentricity: .049, phase: '58deg', diameter: 139820, color: '#d6a477', description: 'A giant world of swirling clouds and storms.', fact: 'Jupiter’s Great Red Spot is a storm larger than Earth.' },
  { id: 'saturn', name: 'Saturn', distance: 9.555, period: 29.447498, eccentricity: .057, phase: '244deg', diameter: 116460, color: '#e4cf91', description: 'A gas giant surrounded by beautiful rings.', fact: 'Saturn’s rings are made mostly of ice and rock.' },
  { id: 'uranus', name: 'Uranus', distance: 19.218, period: 84.016846, eccentricity: .047, phase: '151deg', diameter: 50724, color: '#8bd9df', description: 'A pale ice giant that spins on its side.', fact: 'One Uranus season lasts about 21 Earth years.' },
  { id: 'neptune', name: 'Neptune', distance: 30.07, period: 164.79132, eccentricity: .009, phase: '336deg', diameter: 49244, color: '#5478f5', description: 'A distant blue planet with powerful winds.', fact: 'Neptune takes about 165 Earth years to orbit the Sun.' },
].map((planet) => ({
  ...planet,
  size: `${20 + 52 * Math.log(planet.distance / .387) / Math.log(30.07 / .387)}%`,
  displayDiameter: `${14 + 30 * Math.log(planet.diameter / 4881) / Math.log(139820 / 4881)}px`,
  orbitRatio: Math.sqrt(1 - planet.eccentricity ** 2),
}))

function readBadges(email) {
  try {
    const saved = JSON.parse(localStorage.getItem(getProgressKey('cosmos-mission-badges', email)) || '[]')
    return Array.isArray(saved) ? saved : []
  }
  catch { return [] }
}

function readMissionHistory(email) {
  try {
    const saved = JSON.parse(localStorage.getItem(getProgressKey('cosmos-mission-history', email)) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch { return [] }
}

export default function BuildRocket() {
  const { user } = useAuth()
  const email = user?.email
  const rocket = useSelector((state) => state.rocket.parts)
  const dispatch = useDispatch()
  const mapRef = useRef(null)
  const [message, setMessage] = useState('Drag each part into its matching slot.')
  const [mapOpen, setMapOpen] = useState(false)
  const [launching, setLaunching] = useState(false)
  const [countdown, setCountdown] = useState(null)
  const [rocketInFlight, setRocketInFlight] = useState(false)
  const [mission, setMission] = useState(null)
  const [missionComplete, setMissionComplete] = useState(false)
  const [rocketArmed, setRocketArmed] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [selectedPlanet, setSelectedPlanet] = useState(planets.find((planet) => planet.id === 'earth'))
  const [badges, setBadges] = useState(() => readBadges(email))

  const installedCount = slots.filter((slot) => rocket[slot.type]).length
  const complete = slots.every((slot) => rocket[slot.type])

  useEffect(() => {
    if (mapOpen) mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [mapOpen])

  useEffect(() => {
    if (!launching) return undefined
    const timer = setTimeout(() => {
      setMapOpen(true)
      setLaunching(false)
      setRocketInFlight(true)
    }, 1500)
    return () => clearTimeout(timer)
  }, [launching])

  useEffect(() => {
    if (countdown === null || countdown === 0) return undefined
    const timer = setTimeout(() => setCountdown((value) => value - 1), 520)
    return () => clearTimeout(timer)
  }, [countdown])

  useEffect(() => {
    if (countdown !== 0) return undefined
    const timer = setTimeout(() => {
      setCountdown(null)
      setLaunching(true)
      setMessage('Ignition! Your rocket is lifting off.')
    }, 650)
    return () => clearTimeout(timer)
  }, [countdown])

  function handleDrop(event, slotType) {
    event.preventDefault()
    const part = parts.find((item) => item.id === event.dataTransfer.getData('partId'))
    if (!part) return
    if (part.type !== slotType) {
      setMessage('That part does not fit this slot. Try another one.')
      return
    }
    dispatch(addPart(part))
    setMessage(`${part.name} attached.`)
  }

  function resetRocket() {
    dispatch(resetRocketState())
    setMapOpen(false)
    setLaunching(false)
    setCountdown(null)
    setRocketInFlight(false)
    setMission(null)
    setMissionComplete(false)
    setMessage('Rocket reset. Build it again to get a new mission.')
  }

  function removeRocketPart(type) {
    dispatch(removePart(type))
    setMapOpen(false)
    setLaunching(false)
    setCountdown(null)
    setRocketInFlight(false)
    setMission(null)
    setMissionComplete(false)
    setMessage('Part removed. Rebuild your rocket to launch again.')
  }

  function acceptMission(item) {
    const missionIndex = missions.findIndex((candidate) => candidate.id === item.id)
    if (missionIndex > 0 && !badges.includes(missions[missionIndex - 1].id)) {
      setMessage(`Complete Level ${missions[missionIndex - 1].level}: ${missions[missionIndex - 1].title} first.`)
      return
    }
    setMission(item)
    setMissionComplete(false)
    setRocketArmed(false)
    setMessage(`${item.title} selected. Drag the rocket onto the map or use the Land button.`)
  }

  function completeLanding(planetId) {
    if (!mission) return
    if (mission.id !== planetId) {
      setMessage(`This mission is for ${mission.planet}. Try the glowing ${mission.planet}.`)
      return
    }
    if (!badges.includes(mission.id)) {
      const nextBadges = [...badges, mission.id]
      localStorage.setItem(getProgressKey('cosmos-mission-badges', email), JSON.stringify(nextBadges))
      setBadges(nextBadges)
      const history = readMissionHistory(email)
      history.push({ id: mission.id, date: new Date().toISOString() })
      localStorage.setItem(getProgressKey('cosmos-mission-history', email), JSON.stringify(history))
    }
    setRocketArmed(false)
    setMissionComplete(true)
    setMessage(`Mission complete at ${mission.planet}. Your reward is saved in Mission Badges.`)
  }

  function landOnMap(event) {
    event.preventDefault()
    if (!mission) {
      setMessage('Choose a mission before landing your rocket.')
      return
    }
    if (event.dataTransfer.getData('text/plain') !== 'mission-rocket') return
    completeLanding(mission.id)
  }

  function tapPlanet(planetId) {
    setSelectedPlanet(planets.find((planet) => planet.id === planetId) || { id: 'moon', name: 'Moon', distance: 1, description: 'Earth’s natural satellite and a nearby destination for exploration.', fact: 'The Moon is about 384,400 km from Earth.' })
    if (!mission) {
      setMessage('First accept a mission card above the map.')
      return
    }
    if (rocketArmed) {
      completeLanding(planetId)
      return
    }
    setMessage(`Tap the 🚀 launch pad, then tap ${mission.planet}.`)
  }

  function launchMission() {
    if (!complete || launching || countdown !== null) return
    setMapOpen(false)
    setMessage('Ignition sequence started… preparing your route.')
    setRocketInFlight(false)
    setCountdown(10)
    localStorage.setItem(getProgressKey('cosmos-first-launch', email), 'true')
  }

  return (
    <main className="build-rocket-page">
      <section className="rocket-heading">
        <p className="rocket-eyebrow">COSMIC ENGINEERING LAB</p>
        <h1>Build Your Rocket</h1>
        <p>Assemble your spacecraft, accept a mission, then fly it to the right planet.</p>
      </section>

      <section className="rocket-workshop">
        <div className="parts-panel">
          <p className="step-label">STEP 1</p>
          <h2>Choose your parts</h2>
          <p className="panel-hint">Drag one piece into each matching slot.</p>
          <div className="parts-grid">
            {parts.map((part) => (
              <div key={part.id} className="part-card" draggable onDragStart={(event) => event.dataTransfer.setData('partId', part.id)}>
                <span className="part-symbol">{part.symbol}</span><span>{part.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="assembly-panel">
          <div className="assembly-title-row">
            <div><p className="step-label">STEP 2</p><h2>Assemble your rocket</h2><p className="panel-hint">{installedCount} of 4 parts installed</p></div>
          </div>

          <div className="assembly-stage">
            <div className={`rocket-preview ${countdown !== null ? 'launch-sequence' : ''}`}>
              <div className={`rocket-art ${launching || rocketInFlight ? 'rocket-taking-off' : ''}`} aria-label="Rocket assembly preview">
                <div className={`rocket-nose ${rocket.nose ? (rocket.nose.id === 'nose-round' ? 'nose-rounded' : 'nose-pointed') : 'rocket-ghost-part nose-pointed'}`} />
                <div className={`rocket-fins ${rocket.fins?.id === 'fins-large' ? 'fins-large' : ''} ${!rocket.fins ? 'rocket-ghost-part' : ''}`}><span className="rocket-fin left-fin" /><span className="rocket-fin right-fin" /></div>
                <div className={`rocket-body ${rocket.body?.id === 'body-wide' ? 'body-wide' : 'body-slim'} ${!rocket.body ? 'rocket-ghost-part' : ''}`}><span className="rocket-window" /><span className="rocket-window second-window" /></div>
                <div className={`rocket-engine ${!rocket.engine ? 'rocket-ghost-part' : ''}`}><span />{rocket.engine?.id === 'engine-double' && <span />}</div>
                {launching && <span className="launch-exhaust" aria-hidden="true">🔥</span>}
              </div>
              {countdown !== null && <div className="launch-countdown" role="status"><span key={countdown}>{countdown === 0 ? 'IGNITION!' : `T−${countdown}`}</span><small>PREPARE FOR LIFTOFF</small></div>}
            </div>
            <div className="rocket-actions">
              <span className="rocket-actions-icon">🚀</span>
              <p>{launching ? 'Ignition sequence… lifting off.' : complete ? 'Your ship is ready.' : 'Build all 4 parts to unlock the map.'}</p>
              <button className="launch-button" onClick={launchMission} disabled={!complete || launching || countdown !== null}>{countdown !== null ? (countdown === 0 ? 'Ignition!' : `T−${countdown}`) : launching ? 'Launching…' : 'Launch Mission →'}</button>
              <button className="reset-button" onClick={resetRocket}>Reset rocket</button>
            </div>
          </div>

          <p className="rocket-message" aria-live="polite">{message}</p>
          <div className="rocket-progress" aria-label={`Rocket assembly ${installedCount} of 4 parts`}><div className="rocket-progress-fill" style={{ width: `${installedCount * 25}%` }} /></div>

          <div className="assembly-slots">
            {slots.map((slot) => (
              <div key={slot.type} className={`assembly-slot ${rocket[slot.type] ? 'slot-filled' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => handleDrop(event, slot.type)}>
                <span className="slot-label">{slot.label}</span>
                {rocket[slot.type] ? <div className="installed-part"><span>{rocket[slot.type].symbol}</span><span>{rocket[slot.type].name}</span><button className="remove-part" onClick={() => removeRocketPart(slot.type)}>Remove</button></div> : <span className="empty-slot">Drop part here</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {complete && mapOpen && <section className="mission-map-section map-arriving" id="mission-map" ref={mapRef}>
        <div className="mission-map-heading"><p className="step-label">STEP 3 · MISSION CONTROL</p><h2>Choose a destination</h2><p>Select a mission, then tap the Land button or drag your rocket onto the map.</p></div>
        <div className="mission-offers">
          {missions.map((item, index) => {
            const unlocked = index === 0 || badges.includes(missions[index - 1].id)
            return <button key={item.id} disabled={!unlocked} className={`mission-offer ${mission?.id === item.id ? 'mission-offer-active' : ''} ${!unlocked ? 'mission-offer-locked' : ''}`} onClick={() => acceptMission(item)}><span>{unlocked ? item.icon : '🔒'}</span><small>LEVEL {item.level} · {item.difficulty.toUpperCase()}</small><strong>{item.title}</strong><em>{item.brief}</em><b>{!unlocked ? 'COMPLETE PREVIOUS LEVEL' : mission?.id === item.id ? 'MISSION ACCEPTED' : badges.includes(item.id) ? 'REPLAY MISSION →' : 'ACCEPT MISSION →'}</b></button>
          })}
        </div>
        <div className="mission-map-howto"><span><b>1</b> Choose an unlocked mission card.</span><span><b>2</b> Tap “Land on…” or drag the rocket onto the map.</span></div>

        <div className={`map-and-rocket ${mission ? 'has-mission-rocket' : ''}`}>
          <div className="solar-map-column">
            <div className="solar-map-tools"><span>ORBIT VIEW</span><div><button type="button" onClick={() => setZoom((value) => Math.max(.85, Math.round((value - .1) * 100) / 100))} aria-label="Zoom out" disabled={zoom <= .85}>−</button><output>{Math.round(zoom * 100)}%</output><button type="button" onClick={() => setZoom((value) => Math.min(1.15, Math.round((value + .1) * 100) / 100))} aria-label="Zoom in" disabled={zoom >= 1.15}>+</button><button type="button" onClick={() => { setZoom(1); setSelectedPlanet(planets.find((planet) => planet.id === 'earth')) }}>Reset view</button></div></div>
            <div className={`solar-system-map ${mission ? 'map-drop-ready' : ''}`} aria-label="Interactive solar system map. Drop the rocket anywhere on the map to land at the selected mission destination." onDragOver={(event) => event.preventDefault()} onDrop={landOnMap}>
              <div className="sun-core"><span>☀</span><small>SUN</small></div>
              {planets.map((planet) => <div key={planet.id} className={`solar-orbit ${mission?.id === planet.id || (mission?.id === 'moon' && planet.id === 'earth') ? 'orbit-target' : ''}`} style={{ '--orbit-size': `${parseFloat(planet.size) * zoom}%`, '--orbit-phase': planet.phase }}>
                <div className="planet-track" style={{ '--orbit-duration': `${8 * Math.sqrt(planet.period)}s` }}>
                  <button className={`solar-planet planet-${planet.id} ${mission?.id === planet.id ? 'planet-target' : ''}`} style={{ '--planet-color': planet.color, '--planet-diameter': planet.displayDiameter }} aria-label={`${planet.name}, average distance ${planet.distance} AU${mission?.id === planet.id ? ', mission target' : ''}`} title={`${planet.name} · ${planet.distance} AU from the Sun`} onClick={() => tapPlanet(planet.id)} />
                  {planet.id === 'earth' && <div className={`moon-track ${mission?.id === 'moon' ? 'moon-track-target' : ''}`}><button className={`moon-marker ${mission?.id === 'moon' ? 'moon-marker-target' : ''}`} aria-label="Moon mission destination" title="Moon" onClick={() => tapPlanet('moon')} /></div>}
                </div>
              </div>)}
            </div>
          </div>
          {mission && <div className={`map-rocket-pad ${rocketArmed ? 'rocket-pad-armed' : ''}`}><button type="button" className={`map-rocket ${rocketArmed ? 'rocket-armed' : ''}`} draggable onClick={() => { setRocketArmed(true); setMessage(`Tap the glowing ${mission.planet} or use the Land button.`) }} onDragStart={(event) => event.dataTransfer.setData('text/plain', 'mission-rocket')} aria-label={`Drag this rocket onto the map to land at ${mission.planet}`} aria-pressed={rocketArmed}>🚀</button><div><strong>Your mission rocket</strong><span>{rocketArmed ? `Tap ${mission.planet}, or use the button below` : `Drag onto the map to reach ${mission.planet}`}</span></div><button type="button" className="land-mission-button" onClick={() => completeLanding(mission.id)} disabled={missionComplete}>{missionComplete ? 'Mission complete ✓' : `Land on ${mission.planet} →`}</button></div>}
        </div>
        <div className="planet-legend" aria-label="Planet names and average distances">
          {planets.map((planet) => <button type="button" key={planet.id} className={`planet-legend-item ${mission?.id === planet.id ? 'planet-legend-active' : ''}`} onClick={() => tapPlanet(planet.id)}><i className={`legend-dot planet-${planet.id}`} style={{ '--planet-color': planet.color }} /><span>{planet.name}</span><small>{planet.distance} AU</small></button>)}
          <button type="button" className={`planet-legend-item ${mission?.id === 'moon' ? 'planet-legend-active' : ''}`} onClick={() => tapPlanet('moon')}><i className="legend-dot legend-moon" /><span>Moon</span><small>Earth’s moon</small></button>
        </div>
        {selectedPlanet && <article className="planet-detail-card"><div className={`planet-detail-orb planet-${selectedPlanet.id}`} style={{ '--planet-color': selectedPlanet.color || '#d6d6df' }} /><div><p className="step-label">PLANET FIELD NOTES</p><h3>{selectedPlanet.name}</h3><p>{selectedPlanet.description}</p><strong>Did you know?</strong><p>{selectedPlanet.fact}</p></div><span className="planet-distance">{selectedPlanet.distance} AU<br /><small>from the Sun</small></span></article>}
        <p className="orbit-note">Drop the rocket anywhere inside the map to land at your selected destination. Orbit spacing is compressed for readability; planet sizes are illustrative.</p>
        <p className="map-status" aria-live="polite">{message}</p>
        {mission && missionComplete && <div className="mission-result mission-celebration"><span>✓</span><div><strong>Mission complete</strong><p>Your reward has been added to your collection.</p></div><Link to="/badges" className="mission-badges-link">View Mission Badges →</Link></div>}
      </section>}
    </main>
  )
}
