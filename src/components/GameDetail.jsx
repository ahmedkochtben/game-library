import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addReview, toggleFavorite } from '../Redux/gamesSlice.js'
import { pushToast } from '../Redux/uiSlice.js'

const PLATFORM_ICONS = {
  PC: '🖥️',
  'PlayStation 5': '🎮',
  'Xbox Series X': '🟢',
  'Nintendo Switch': '🔴',
  Mobile: '📱',
}

function Stars({ value, onRate, size = 'md' }) {
  const [hover, setHover] = useState(0)
  const display = hover || value
  return (
    <div className={`stars stars-${size}`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= display ? 'star filled' : 'star'}
          onMouseEnter={() => onRate && setHover(n)}
          onMouseLeave={() => onRate && setHover(0)}
          onClick={() => onRate && onRate(n)}
          role={onRate ? 'button' : undefined}
          aria-label={`${n} étoile${n > 1 ? 's' : ''}`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function GameDetail({ game, onClose, onEdit }) {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  if (!game) return null

  const reviews = game.reviews || []
  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  const handleAddReview = (e) => {
    e.preventDefault()
    if (!rating || !comment.trim()) return
    dispatch(
      addReview(game.id, {
        author: user?.username || 'Anonyme',
        rating,
        comment: comment.trim(),
      }),
    )
    dispatch(pushToast('Merci pour ton avis ! ⭐'))
    setRating(0)
    setComment('')
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card detail-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{game.title}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer">
            ✖
          </button>
        </div>

        <div className="detail-body">
          <div className="detail-media">
            <img src={game.image} alt={game.title} />
            <button
              className={game.favorite ? 'fav-btn active' : 'fav-btn'}
              onClick={() => dispatch(toggleFavorite(game.id))}
              aria-label="Basculer favori"
            >
              {game.favorite ? '❤️' : '🤍'}
            </button>
          </div>

          <div className="detail-info">
            <div className="game-card-tags">
              <span className="tag tag-genre">{game.genre}</span>
              <span className="tag tag-platform">
                {PLATFORM_ICONS[game.platform] ?? '🎲'} {game.platform}
              </span>
            </div>

            <div className="detail-rating-row">
              <Stars value={Math.round(avgRating)} />
              <span className="detail-rating-value">
                {avgRating ? avgRating.toFixed(1) : '—'} / 5 · {reviews.length} avis
              </span>
            </div>

            <div className="detail-price">{Number(game.price).toFixed(2)} €</div>

            <div className="detail-actions">
              <button className="btn btn-edit" onClick={() => onEdit(game)}>
                ✏️ Modifier
              </button>
            </div>
          </div>
        </div>

        <div className="reviews-section">
          <h3>💬 Avis des joueurs</h3>

          {reviews.length === 0 ? (
            <p className="reviews-empty">Aucun avis pour le moment — sois le premier à donner ton avis !</p>
          ) : (
            <ul className="reviews-list">
              {reviews.map((r) => (
                <li key={r.id} className="review-item">
                  <div className="review-head">
                    <strong>{r.author}</strong>
                    <Stars value={r.rating} size="sm" />
                  </div>
                  <p>{r.comment}</p>
                </li>
              ))}
            </ul>
          )}

          <form className="review-form" onSubmit={handleAddReview}>
            <div className="review-form-row">
              <span>Ta note :</span>
              <Stars value={rating} onRate={setRating} />
            </div>
            <textarea
              className="input"
              rows={2}
              placeholder="Partage ton avis sur ce jeu…"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={!rating || !comment.trim()}>
              Publier l'avis
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
