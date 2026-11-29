import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../Redux/authSlice.js'
import { toggleTheme, setView } from '../Redux/uiSlice.js'

export default function Profile() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const theme = useSelector((state) => state.ui.theme)
  const games = useSelector((state) => state.games)

  if (!user) return null

  const favoriteCount = games.filter((g) => g.favorite).length
  const reviewCount = games.reduce((sum, g) => sum + (g.reviews?.length || 0), 0)

  return (
    <section className="profile-page">
      <div className="profile-card">
        <img className="profile-avatar" src={user.avatar} alt={user.username} />
        <h2>{user.username}</h2>
        <p className="profile-subtitle">
          {user.guest ? 'Session invité' : 'Membre'} · connecté depuis{' '}
          {new Date(user.joinedAt).toLocaleString('fr-FR')}
        </p>

        <div className="profile-stats">
          <div className="profile-stat">
            <strong>{games.length}</strong>
            <span>jeux</span>
          </div>
          <div className="profile-stat">
            <strong>{favoriteCount}</strong>
            <span>favoris</span>
          </div>
          <div className="profile-stat">
            <strong>{reviewCount}</strong>
            <span>avis postés</span>
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn btn-ghost" onClick={() => dispatch(toggleTheme())}>
            {theme === 'dark' ? '☀️ Thème clair' : '🌙 Thème sombre'}
          </button>
          <button className="btn btn-ghost" onClick={() => dispatch(setView('favorites'))}>
            ❤️ Voir mes favoris
          </button>
          <button className="btn btn-delete" onClick={() => dispatch(logout())}>
            🚪 Se déconnecter
          </button>
        </div>
      </div>
    </section>
  )
}
