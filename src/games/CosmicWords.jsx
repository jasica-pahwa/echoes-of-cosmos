import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../context/useAuth.js'
import { getProgressKey } from '../utils/progressStorage.js'
import './CosmicWords.css'

const words = [
  { answer: 'MARS', scrambled: 'RSAM' },
  { answer: 'EARTH', scrambled: 'HATER' },
  { answer: 'VENUS', scrambled: 'SNEVU' },
  { answer: 'JUPITER', scrambled: 'TREPIJU' },
  { answer: 'SATURN', scrambled: 'NUTARS' },
  { answer: 'NEPTUNE', scrambled: 'PUNTEEN' },
  { answer: 'GALAXY', scrambled: 'YALAGX' },
  { answer: 'MOON', scrambled: 'ONOM' },
  { answer: 'ASTEROID', scrambled: 'DOSERTAI' },
  { answer: 'COMET', scrambled: 'TEMOC' },
]

export default function CosmicWords() {
  const { user } = useAuth()
  const [wordIndex, setWordIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)
  const currentWord = words[wordIndex]

  function submitAnswer(event) {
    event.preventDefault()
    if (answered || !answer.trim()) return

    if (answer.trim().toUpperCase() === currentWord.answer) {
      setScore((currentScore) => currentScore + 1)
      setFeedback('Stellar work! That is correct! ✨')
    } else {
      setFeedback(`Nice try! The word was ${currentWord.answer}. Keep exploring! 🌟`)
    }
    setAnswered(true)
  }

  function nextWord() {
    if (wordIndex === words.length - 1) {
      try {
        const scoreKey = getProgressKey('cosmos-word-best', user?.email)
        const bestScore = Number(localStorage.getItem(scoreKey) || 0)
        if (score > bestScore) localStorage.setItem(scoreKey, String(score))
      } catch { /* The round can still finish if storage is unavailable. */ }
      setFinished(true)
      return
    }
    setWordIndex((currentIndex) => currentIndex + 1)
    setAnswer('')
    setFeedback('')
    setAnswered(false)
  }

  function playAgain() {
    setWordIndex(0)
    setAnswer('')
    setScore(0)
    setFeedback('')
    setAnswered(false)
    setFinished(false)
  }

  return (
    <main className="cosmic-words-page">
      <div className="word-stars" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div>
      <span className="word-planet word-planet-one" aria-hidden="true">🪐</span>
      <span className="word-planet word-planet-two" aria-hidden="true">🌙</span>
      <section className="cosmic-words-card" aria-labelledby="cosmic-words-title">
        <p className="eyebrow">🌠 SPACE WORD CHALLENGE</p>
        <h1 id="cosmic-words-title">Cosmic Words</h1>
        <p className="cosmic-words-intro">Put the mixed-up letters back in orbit and uncover a space word.</p>

        {finished ? (
          <div className="word-finish" role="status">
            <span aria-hidden="true">🏆</span>
            <p className="word-count-label">MISSION COMPLETE</p>
            <h2>{score} <small>/ 10</small></h2>
            <p>You solved {score} space {score === 1 ? 'word' : 'words'}!</p>
            {score >= 8 && <div className="word-genius-reward"><span>🏅</span><p><strong>Space Genius unlocked!</strong><br />Your score earned a Mission Badge.</p><Link to="/badges">View badge →</Link></div>}
            <button className="word-primary-button" type="button" onClick={playAgain}>Play Again ↻</button>
          </div>
        ) : (
          <>
            <div className="word-game-topline"><span>WORD {wordIndex + 1} / {words.length}</span><strong>⭐ SCORE {score}</strong></div>
            <div className="word-progress"><span style={{ width: `${((wordIndex + 1) / words.length) * 100}%` }} /></div>
            <div className="scrambled-word" aria-label={`Scrambled letters: ${currentWord.scrambled.split('').join(' ')}`}>
              {currentWord.scrambled.split('').map((letter, index) => <span key={`${letter}-${index}`}>{letter}</span>)}
            </div>
            <form className="word-answer-form" onSubmit={submitAnswer}>
              <label htmlFor="cosmic-word-answer">What is the space word?</label>
              <input id="cosmic-word-answer" type="text" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Type your answer" autoComplete="off" spellCheck="false" disabled={answered} />
              {!answered && <button className="word-primary-button" type="submit" disabled={!answer.trim()}>Submit Answer ↗</button>}
            </form>
            {feedback && <p className={`word-feedback ${answer.trim().toUpperCase() === currentWord.answer ? 'word-feedback-correct' : ''}`} role="status" aria-live="polite">{feedback}</p>}
            {answered && <button className="word-next-button" type="button" onClick={nextWord}>{wordIndex === words.length - 1 ? 'See My Score →' : 'Next Word →'}</button>}
          </>
        )}
      </section>
    </main>
  )
}
