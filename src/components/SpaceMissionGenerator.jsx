import { useState } from 'react'
import { Link } from 'react-router-dom'
import './SpaceMissionGenerator.css'

const challenges = [
  { topic: 'THE MOON', question: 'Why do astronauts wear spacesuits outside their spacecraft?', options: ['To carry air and stay safe', 'To help them fly faster', 'To keep their food cold'], answer: 'To carry air and stay safe', fact: 'A spacesuit supplies oxygen and protects astronauts from extreme temperatures.' },
  { topic: 'MERCURY', question: 'Which planet is closest to the Sun?', options: ['Mercury', 'Earth', 'Mars'], answer: 'Mercury', fact: 'Mercury is the smallest planet and orbits closest to the Sun.' },
  { topic: 'VENUS', question: 'Which planet has the hottest surface in our Solar System?', options: ['Venus', 'Jupiter', 'Neptune'], answer: 'Venus', fact: 'Thick clouds trap heat in Venus’s atmosphere, making it the hottest planet.' },
  { topic: 'MARS', question: 'What gives Mars its rusty red colour?', options: ['Iron-rich dust', 'Red oceans', 'Glowing plants'], answer: 'Iron-rich dust', fact: 'Iron in Martian rocks and dust reacts with oxygen, much like rust on Earth.' },
  { topic: 'JUPITER', question: 'What is Jupiter’s Great Red Spot?', options: ['A huge storm', 'A deep ocean', 'A giant volcano'], answer: 'A huge storm', fact: 'The Great Red Spot is a giant storm that has raged for hundreds of years.' },
  { topic: 'SATURN', question: 'What are Saturn’s rings made mostly of?', options: ['Ice and rock', 'Fire and gas', 'Liquid water'], answer: 'Ice and rock', fact: 'Saturn’s rings contain countless pieces of ice and rocky material.' },
  { topic: 'URANUS', question: 'What is unusual about the way Uranus spins?', options: ['It spins on its side', 'It does not spin', 'It spins around the Sun twice'], answer: 'It spins on its side', fact: 'Uranus is tilted so far that it appears to rotate on its side.' },
  { topic: 'NEPTUNE', question: 'Which planet takes about 165 Earth years to orbit the Sun?', options: ['Neptune', 'Venus', 'Mercury'], answer: 'Neptune', fact: 'Neptune is so far from the Sun that one orbit takes about 165 Earth years.' },
]

function chooseQuestion(previous) {
  const otherQuestions = challenges.filter((item) => item.topic !== previous?.topic)
  return otherQuestions[Math.floor(Math.random() * otherQuestions.length)]
}

export default function SpaceMissionGenerator() {
  const [question, setQuestion] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [feedback, setFeedback] = useState('')
  const [answered, setAnswered] = useState(false)

  function generateQuestion() {
    setQuestion(chooseQuestion(question))
    setSelectedAnswer('')
    setFeedback('')
    setAnswered(false)
  }

  function checkAnswer() {
    if (!selectedAnswer) return
    if (selectedAnswer === question.answer) {
      setFeedback(`Correct! ${question.fact}`)
      setAnswered(true)
    } else {
      setFeedback('Not quite. Choose another answer and try again!')
    }
  }

  return (
    <section className="mission-generator-section" id="mission-generator" aria-labelledby="mission-generator-title">
      <div className="wrap">
        <div className="mission-generator-card">
          <div className="mission-generator-orbit" aria-hidden="true"><span>🧠</span></div>
          <div className="mission-generator-content">
            <p className="eyebrow">🧠 SPACE KNOWLEDGE · QUICK ROUND</p>
            <h2 id="mission-generator-title">Cosmic Quick Challenge</h2>
            <p className="mission-generator-intro">Try a one-question space quiz and learn a new fact. For rocket building, planet landings, and mission badges, visit <Link to="/build-rocket">Rocket Mission Control</Link>.</p>

            {question ? (
              <article className="quick-challenge" aria-live="polite" aria-atomic="true">
                <span className="quick-challenge-topic">{question.topic}</span>
                <h3>{question.question}</h3>
                <div className="quick-challenge-options">
                  {question.options.map((option) => <button type="button" key={option} className={selectedAnswer === option ? 'quick-answer-selected' : ''} aria-pressed={selectedAnswer === option} disabled={answered} onClick={() => { setSelectedAnswer(option); setFeedback('') }}>{option}</button>)}
                </div>
                {feedback && <p className={`quick-challenge-feedback ${answered ? 'quick-answer-correct' : ''}`} role="status">{feedback}</p>}
                {!answered && <button className="quick-check-button" type="button" onClick={checkAnswer} disabled={!selectedAnswer}>Check answer</button>}
              </article>
            ) : (
              <div className="mission-ready" role="status"><span aria-hidden="true">✨</span><p>Your next space question is ready when you are.</p></div>
            )}

            <button className="btn btn-primary mission-generate-button" type="button" onClick={generateQuestion}>
              {question ? 'Try another question' : 'Get a quick challenge'} <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
