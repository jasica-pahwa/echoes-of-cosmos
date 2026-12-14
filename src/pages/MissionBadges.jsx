import { Link } from 'react-router-dom'
import achievements from '../data/achievements.js'
import useAuth from '../context/useAuth.js'
import { getProgressKey } from '../utils/progressStorage.js'
import './MissionBadges.css'

function getCompleted(email) {
  try {
    const saved = JSON.parse(localStorage.getItem(getProgressKey('cosmos-mission-badges', email)) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch { return [] }
}

export default function MissionBadges() {
  const { user } = useAuth()
  const email = user?.email
  const completed = getCompleted(email)
  const state = {
    completed,
    launched: localStorage.getItem(getProgressKey('cosmos-first-launch', email)) === 'true',
    wordBest: Number(localStorage.getItem(getProgressKey('cosmos-word-best', email)) || 0),
  }
  const badges = achievements.map((badge) => ({ ...badge, value: badge.progress(state) }))
  const earnedCount = badges.filter((badge) => badge.value >= badge.goal).length

  return (
    <main className="badges-page">
      <section className="badges-heading">
        <p className="rocket-eyebrow">ASTRONAUT ACHIEVEMENTS</p>
        <h1>Mission Badges</h1>
        <p>Every badge is earned by a real launch, mission, or Cosmic Words score.</p>
        <div className="badge-count">🏅 {earnedCount} of {badges.length} badges unlocked</div>
      </section>
      <section className="badge-grid" aria-label="Achievement collection">
        {badges.map((badge) => {
          const unlocked = badge.value >= badge.goal
          const percentage = Math.min(100, Math.round((badge.value / badge.goal) * 100))
          return <article className={`badge-card ${unlocked ? 'badge-unlocked' : 'badge-locked'}`} key={badge.id}>
            <span className="badge-emblem" aria-hidden="true">{unlocked ? badge.icon : '🔒'}</span>
            <p className="badge-planet">{unlocked ? 'ACHIEVEMENT UNLOCKED' : 'LOCKED ACHIEVEMENT'}</p>
            <h2>{badge.name}</h2>
            <p>{badge.description}</p>
            <div className="badge-progress-track"><span style={{ width: `${percentage}%` }} /></div>
            <small className="badge-howto">How to earn it: {badge.howTo}</small>
            <span className="badge-state">{unlocked ? 'UNLOCKED' : `${percentage}% COMPLETE`}</span>
          </article>
        })}
      </section>
      <p className="badges-back"><Link to="/dashboard" className="btn">🧑‍🚀 Explorer Dashboard</Link> <Link to="/build-rocket" className="btn btn-primary">🚀 Rocket Launch</Link></p>
    </main>
  )
}
