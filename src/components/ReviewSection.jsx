import { useState } from 'react'
import './CommunitySections.css'

const reviews = [
  { name: 'Aanya', role: 'Curious explorer', avatar: '👩🏽‍🚀', quote: 'The planet pages make space easy to understand. I came for one fact and ended up exploring for an hour!' },
  { name: 'Leo', role: 'Cosmic Words fan', avatar: '🧑🏻‍🚀', quote: 'The word game is a fun way to learn. I love challenging my friends to beat my score.' },
  { name: 'Mira', role: 'Future astronaut', avatar: '👩🏾‍🚀', quote: 'It feels like a little space clubhouse. The bright design and fun facts make me want to keep coming back.' },
]

function readCustomerReviews() {
  try {
    const saved = JSON.parse(localStorage.getItem('cosmos-customer-reviews') || '[]')
    return Array.isArray(saved) ? saved : []
  } catch { return [] }
}

export default function ReviewSection() {
  const [customerReviews, setCustomerReviews] = useState(readCustomerReviews)
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(0)
  const allReviews = [...customerReviews].reverse().concat(reviews)
  const pageCount = Math.ceil(allReviews.length / 3)
  const visibleReviews = allReviews.slice(page * 3, page * 3 + 3)

  function submitReview(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const review = {
      id: Date.now(),
      name: formData.get('name').trim(),
      role: 'Space explorer',
      avatar: '🧑‍🚀',
      rating: Number(formData.get('rating')),
      quote: formData.get('review').trim(),
    }
    const updatedReviews = [...customerReviews, review]

    try {
      localStorage.setItem('cosmos-customer-reviews', JSON.stringify(updatedReviews))
      setCustomerReviews(updatedReviews)
      setPage(0)
      form.reset()
      setStatus('Thanks for sharing! Your review has been added.')
    } catch {
      setStatus('We could not save your review. Please try again.')
    }
  }

  return (
    <section className="community-section review-section" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="community-heading">
          <p className="eyebrow">💫 NOTES FROM THE CREW</p>
          <h2 id="reviews-title">Explorer reviews</h2>
          <p>Read what explorers think, then share your own experience.</p>
        </div>
        <div className="review-grid">
          {visibleReviews.map((review) => (
            <article className="review-card card" key={review.id || review.name}>
              <div className="review-stars" role="img" aria-label={`${review.rating || 5} out of 5 stars`}>{'★'.repeat(review.rating || 5)}</div>
              <blockquote>“{review.quote}”</blockquote>
              <div className="review-author">
                <span className="review-avatar" aria-hidden="true">{review.avatar}</span>
                <span><strong>{review.name}</strong><small>{review.role}</small></span>
              </div>
            </article>
          ))}
        </div>
        {pageCount > 1 && <nav className="review-pagination" aria-label="Review pages"><button type="button" onClick={() => setPage((current) => Math.max(0, current - 1))} disabled={page === 0}>← Previous</button><span>Page {page + 1} of {pageCount}</span><button type="button" onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))} disabled={page === pageCount - 1}>Next →</button></nav>}
        <form className="review-form card" onSubmit={submitReview}>
          <div className="review-form-heading"><p className="eyebrow">✍️ YOUR TURN</p><h3>Share a review</h3><p>Tell other explorers what you enjoyed.</p></div>
          <div className="review-form-fields">
            <label>Your name<input name="name" type="text" autoComplete="name" maxLength="40" placeholder="e.g. Sam" required /></label>
            <label>Star rating<select name="rating" defaultValue="5"><option value="5">★★★★★ · Loved it</option><option value="4">★★★★ · Great</option><option value="3">★★★ · Good</option><option value="2">★★ · Could be better</option><option value="1">★ · Needs work</option></select></label>
            <label className="review-message-field">Your review<textarea name="review" rows="3" maxLength="300" placeholder="What was your favorite part?" required /></label>
          </div>
          <div className="review-form-footer"><button className="btn btn-primary" type="submit">Send review <span aria-hidden="true">↗</span></button><p role="status" aria-live="polite">{status || 'Reviews are saved on this device.'}</p></div>
        </form>
      </div>
    </section>
  )
}
