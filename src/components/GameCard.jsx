import { useDispatch } from 'react-redux'
import { deleteGame, toggleFavorite } from '../Redux/gamesSlice.js'
import { pushToast } from '../Redux/uiSlice.js'

const PLATFORM_ICONS = {
  PC: '🖥️',
  'PlayStation 5': '🎮',
  'Xbox Series X': '🟢',
  'Nintendo Switch': '🔴',
  Mobile: '📱',
}

export default function GameCard({ game, onEdit, onOpen }) {
  const dispatch = useDispatch()

  const reviews = game.reviews || []
  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0

  const handleDelete = (e) => {
    e.stopPropagation()
    if (window.confirm(`Supprimer « ${game.title} » de la bibliothèque ?`)) {
      dispatch(deleteGame(game.id))
      dispatch(pushToast(`« ${game.title} » supprimé de la bibliothèque 🗑️`, 'danger'))
    }
  }

  const handleEdit = (e) => {
    e.stopPropagation()
    onEdit(game)
  }

  const handleFavorite = (e) => {
    e.stopPropagation()
    dispatch(toggleFavorite(game.id))
  }

  return (
    <div className="game-card" onClick={() => onOpen?.(game)} role="button" tabIndex={0}>
      <div className="game-card-media">
        <img src={game.image} alt={game.title} loading="lazy" />
        <span className="game-card-price">{Number(game.price).toFixed(2)} €</span>
        <button
          className={game.favorite ? 'fav-btn active' : 'fav-btn'}
          onClick={handleFavorite}
          aria-label="Basculer favori"
        >
          {game.favorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="game-card-body">
        <h3 className="game-card-title">{game.title}</h3>

        {avgRating > 0 && (
          <div className="game-card-rating">
            <span className="mini-stars">
              {'★'.repeat(Math.round(avgRating))}
              {'☆'.repeat(5 - Math.round(avgRating))}
            </span>
            <span className="mini-rating-value">{avgRating.toFixed(1)}</span>
          </div>
        )}

        <div className="game-card-tags">
          <span className="tag tag-genre">{game.genre}</span>
          <span className="tag tag-platform">
            {PLATFORM_ICONS[game.platform] ?? '🎲'} {game.platform}
          </span>
        </div>

        <div className="game-card-actions">
          <button className="btn btn-edit" onClick={handleEdit}>
            ✏️ Edit
          </button>
          <button className="btn btn-delete" onClick={handleDelete}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  )
}
