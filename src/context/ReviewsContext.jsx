import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const REVIEWS_KEY = 'salupi_resenas'
const ReviewsContext = createContext(null)

function readReviews() {
  try {
    const raw = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}')
    return raw && typeof raw === 'object' ? raw : {}
  } catch {
    return {}
  }
}

// reseña: { id, author, rating (1..5), comment, date }
export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState({})
  const [listo, setListo] = useState(false)

  useEffect(() => {
    setReviews(readReviews())
    setListo(true)
  }, [])

  useEffect(() => {
    if (!listo) return
    try {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews))
    } catch {
      /* noop */
    }
  }, [reviews, listo])

  const addReview = useCallback((slug, { author, rating, comment }) => {
    const entry = {
      id: `r_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      author: author?.trim() || 'Anónimo',
      rating: Math.max(1, Math.min(5, Math.round(Number(rating) || 5))),
      comment: comment?.trim() || '',
      date: new Date().toISOString(),
    }
    setReviews((prev) => ({ ...prev, [slug]: [entry, ...(prev[slug] || [])] }))
    return entry
  }, [])

  const getReviews = useCallback((slug) => reviews[slug] || [], [reviews])

  const getAverage = useCallback(
    (slug) => {
      const list = reviews[slug] || []
      if (list.length === 0) return { average: 0, count: 0 }
      const average = list.reduce((s, r) => s + r.rating, 0) / list.length
      return { average: Math.round(average * 10) / 10, count: list.length }
    },
    [reviews],
  )

  return (
    <ReviewsContext.Provider value={{ addReview, getReviews, getAverage }}>
      {children}
    </ReviewsContext.Provider>
  )
}

export function useReviews() {
  const ctx = useContext(ReviewsContext)
  if (!ctx) throw new Error('useReviews debe usarse dentro de <ReviewsProvider>')
  return ctx
}
