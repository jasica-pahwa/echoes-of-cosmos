import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../context/useAuth.js'
import missions from '../data/missions.js'
import achievements from '../data/achievements.js'
import { getProgressKey } from '../utils/progressStorage.js'
import './SpaceExplorerDashboard.css'

function getSavedArray(key, email) {
  try {
    const value = JSON.parse(localStorage.getItem(getProgressKey(key, email)) || '[]')
    return Array.isArray(value) ? value : []
  } catch { return [] }
}

export default function SpaceExplorerDashboard() {
  const { user } = useAuth()
  const email = user?.email
  const [completed] = useState(() => getSavedArray('cosmos-mission-badges', email))
  const [history] = useState(() => getSavedArray('cosmos-mission-history', email))
  const [launched] = useState(() => localStorage.getItem(getProgressKey('cosmos-first-launch', email)) === 'true')
  const [wordBest] = useState(() => Number(localStorage.getItem(getProgressKey('cosmos-word-best', email)) || 0))
  const progress = Math.round((completed.length / missions.length) * 100)
  const level = Math.min(completed.length + 1, missions.length)
  const earnedBadges = achievements.filter((badge) => badge.progress({ completed, launched, wordBest }) >= badge.goal)
  const recent = [...history].reverse().slice(0, 3)
  const name = user?.name || 'Space Cadet'

  return (
    <main className="explorer-dashboard">
      <header className="dashboard-heading">
        <p className="dashboard-eyebrow">MISSION CONTROL · FLIGHT RECORD</p>
        <h1>Space Explorer Dashboard</h1>
        <p>Your journey through the Solar System, all in one place.</p>
      </header>

      <section className="dashboard-profile">
        <div className="astronaut-avatar" aria-hidden="true"><span>👩‍🚀</span><i>✦</i></div>
        <div className="profile-name"><p>ASTRONAUT PROFILE</p><h2>{name}</h2><span>Level {level} Explorer</span></div>
        <div className="profile-stat"><strong>{completed.length}</strong><span>Missions complete</span></div>
        <div className="profile-stat"><strong>{missions.filter((mission) => completed.includes(mission.id)).reduce((total, mission) => total + mission.points, 0)}</strong><span>Star points</span></div>
        <div className="profile-stat"><strong>{earnedBadges.length}</strong><span>Badges earned</span></div>
      </section>

      <section className="dashboard-progress-grid">
        <article className="dashboard-card overall-progress">
          <div className="dashboard-card-heading"><div><p className="dashboard-eyebrow">FLIGHT PROGRESS</p><h2>Solar System Survey</h2></div><strong>{progress}%</strong></div>
          <div className="dashboard-progress-bar"><span style={{ width: `${progress}%` }} /></div>
          <div className="progress-caption"><span>{completed.length} missions complete</span><span>{missions.length - completed.length} remaining</span></div>
          <p className="dashboard-hint">Complete each mission to unlock the next destination.</p>
        </article>
        <article className="dashboard-card mission-totals">
          <p className="dashboard-eyebrow">MISSION TRACKER</p><h2>Mission status</h2>
          <div><span>Available missions</span><strong>{missions.length}</strong></div>
          <div><span>Completed</span><strong>{completed.length}</strong></div>
          <div><span>Remaining</span><strong>{missions.length - completed.length}</strong></div>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading"><div><p className="dashboard-eyebrow">DESTINATION MAP</p><h2>Unlock your next world</h2></div><Link to="/build-rocket" className="dashboard-text-link">Open Rocket Launch →</Link></div>
        <div className="exploration-map">
          {missions.map((mission, index) => {
            const done = completed.includes(mission.id)
            const unlocked = index === 0 || completed.includes(missions[index - 1].id)
            const current = !done && unlocked
            return <article key={mission.id} className={`destination-card ${done ? 'destination-complete' : ''} ${current ? 'destination-current' : ''} ${!unlocked ? 'destination-locked' : ''}`}>
              <span className="destination-level">LEVEL {mission.level}</span><span className="destination-planet">{unlocked ? mission.icon : '🔒'}</span>
              <h3>{mission.planet}</h3><p>{mission.brief}</p>
              <span className="destination-status">{done ? '✓ COMPLETE' : current ? 'CURRENT MISSION' : 'LOCKED'}</span>
              {(done || current) && <Link className="destination-action" to="/build-rocket">{current ? (launched ? 'Continue Mission →' : 'Start Mission →') : 'Replay Mission →'}</Link>}
            </article>
          })}
        </div>
      </section>

      <section className="dashboard-section dashboard-lower-grid">
        <article className="dashboard-card recent-missions"><div className="dashboard-section-heading"><div><p className="dashboard-eyebrow">RECENT FLIGHTS</p><h2>Mission history</h2></div></div>
          {recent.length ? <ul>{recent.map((entry, index) => { const mission = missions.find((item) => item.id === entry.id); return mission && <li key={`${entry.id}-${entry.date || index}`}><span>{mission.icon}</span><div><strong>{mission.title}</strong><small>{entry.date ? new Date(entry.date).toLocaleDateString() : 'Completed'}</small></div><b>+{mission.points} pts</b></li> })}</ul> : <div className="dashboard-empty"><span>🛰️</span><p>No missions completed yet. Your first flight is waiting.</p><Link to="/build-rocket">Build a rocket →</Link></div>}
        </article>
        <article className="dashboard-card badge-preview"><div className="dashboard-section-heading"><div><p className="dashboard-eyebrow">ACHIEVEMENTS</p><h2>Earned badges</h2></div><Link to="/badges" className="dashboard-text-link">View all →</Link></div>
          {earnedBadges.length ? <div className="dashboard-badge-list">{earnedBadges.slice(-4).map((badge) => <span key={badge.id} title={badge.name}>{badge.icon}</span>)}</div> : <div className="dashboard-empty"><span>🏅</span><p>Complete a mission to earn your first badge.</p><Link to="/build-rocket">Start a mission →</Link></div>}
        </article>
      </section>
    </main>
  )
}
