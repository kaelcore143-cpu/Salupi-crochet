import { useState } from 'react'
import { useReviews } from '../context/ReviewsContext'
import StarRating from './StarRating'

export default function ReviewsSection({ slug }) {
  const { getReviews, getAverage, addReview } = useReviews()
  const reviews = getReviews(slug)
  const { average, count } = getAverage(slug)

  const [author, setAuthor] = useState('')
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    if (!rating || !comment.trim()) return
    addReview(slug, { author, rating, comment: comment.trim() })
    setAuthor('')
    setComment('')
    setRating(0)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <section className="mt-12">
      <h2 className="section-title mb-4">Opiniones</h2>

      <div className="flex items-center gap-3">
        <StarRating value={average} count={count} size={20} />
        <span className="text-sm text-salupi-brown/90">
          {count > 0 ? `${average} de 5 · ${count} opinión${count !== 1 ? 'es' : ''}` : 'Sin opiniones aún'}
        </span>
      </div>

      {/* formulario */}
      <form onSubmit={onSubmit} className="card mt-6 max-w-xl space-y-3 p-5">
        <h3 className="font-serif text-lg text-salupi-brown">Deja tu opinión</h3>
        <div>
          <span className="mb-1 block text-sm text-salupi-brown/90">Tu valoración</span>
          <StarRating value={rating} onChange={setRating} size={22} showCount={false} label="Tu valoración" />
        </div>
        <div>
          <label htmlFor="review-author" className="mb-1 block text-sm text-salupi-brown/90">Tu nombre</label>
          <input
            id="review-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Anónimo"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="review-comment" className="mb-1 block text-sm text-salupi-brown/90">Comentario</label>
          <textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            placeholder="Cuéntanos cómo fue tu experiencia..."
            className="field resize-y"
          />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" className="btn-primary text-sm" disabled={!rating || !comment.trim()}>Enviar opinión</button>
          {submitted && <span role="status" className="text-sm text-salupi-brown">¡Gracias!</span>}
        </div>
        <p className="text-[11px] text-salupi-brown/90">Las opiniones se guardan en tu navegador (localStorage).</p>
      </form>

      {/* lista */}
      {reviews.length > 0 ? (
        <ul className="mt-6 max-w-xl space-y-4">
          {reviews.map((r) => (
            <li key={r.id} className="card p-4">
              <div className="flex items-center justify-between">
                <StarRating value={r.rating} size={14} showCount={false} />
                <span className="text-xs text-salupi-brown/90">{new Date(r.date).toLocaleDateString('es-CO')}</span>
              </div>
              <p className="mt-1 font-medium text-salupi-brown">{r.author}</p>
              {r.comment && <p className="mt-1 text-sm text-salupi-brown/90">{r.comment}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-sm text-salupi-brown/90">Aún no hay opiniones. ¡Sé el primero!</p>
      )}
    </section>
  )
}
