import missions from './missions.js'

const achievements = [
  { id: 'first-launch', name: 'First Launch', description: 'Your first completed rocket takes flight.', howTo: 'Assemble the rocket and choose Launch Mission.', icon: '🚀', progress: (state) => state.launched ? 1 : 0, goal: 1 },
  ...missions.map((mission) => ({ id: mission.id, name: mission.badge, description: mission.brief, howTo: `Complete the ${mission.title} mission.`, icon: mission.icon, progress: (state) => state.completed.includes(mission.id) ? 1 : 0, goal: 1 })),
  { id: 'space-genius', name: 'Space Genius', description: 'Show your knowledge of the cosmos.', howTo: 'Solve at least 8 of the 10 words in Cosmic Words.', icon: '🧠', progress: (state) => Math.min(1, state.wordBest / 8), goal: 1 },
  { id: 'solar-expert', name: 'Solar System Expert', description: 'Complete all five planet missions.', howTo: 'Finish all five exploration levels.', icon: '🌌', progress: (state) => state.completed.length, goal: missions.length },
  { id: 'mission-master', name: 'Mission Master', description: 'Launch your rocket and complete every destination mission.', howTo: 'Launch at least once and complete all five levels.', icon: '🏆', progress: (state) => state.launched ? state.completed.length : 0, goal: missions.length },
]

export default achievements
