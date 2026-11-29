import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setView, toggleTheme } from '../Redux/uiSlice.js'
import { logout } from '../Redux/authSlice.js'

const NAV_ITEMS = [
  { id: 'library', label: 'Bibliothèque', icon: '🎮' },
  { id: 'favorites', label: 'Favoris', icon: '❤️' },
  { id: 'stats', label: 'Statistiques', icon: '📊' },
  { id: 'profile', label: 'Profil', icon: '👤' },
]

export default function Navbar() {
  const dispatch = useDispatch()
  const view = useSelector((state) => state.ui.view)
  const theme = useSelector((state) => state.ui.theme)
  const user = useSelector((state) => state.auth.user)
  const favoriteCount = useSelector((state) => state.games.filter((g) => g.favorite).length)
  const [mobileOpen, setMobileOpen] = useState(false)

  const go = (id) => {
    dispatch(setView(id))
    setMobileOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => go('library')}>
          <span>🎮</span> Game Library
        </button>

        <button
          className="navbar-burger"
          aria-label="Ouvrir le menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? '✖' : '☰'}
        </button>

        <div className={mobileOpen ? 'navbar-links open' : 'navbar-links'}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={view === item.id ? 'navbar-link active' : 'navbar-link'}
              onClick={() => go(item.id)}
            >
              <span className="navbar-link-icon">{item.icon}</span>
              {item.label}
              {item.id === 'favorites' && favoriteCount > 0 && (
                <span className="navbar-badge">{favoriteCount}</span>
              )}
            </button>
          ))}
        </div>

        <div className="navbar-actions">
          <button
            className="theme-toggle"
            onClick={() => dispatch(toggleTheme())}
            aria-label="Changer de thème"
            title={theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {user && (
            <button className="navbar-user" onClick={() => go('profile')}>
              <img src={user.avatar} alt={user.username} />
              <span>{user.username}</span>
            </button>
          )}

          <button className="btn btn-ghost navbar-logout" onClick={() => dispatch(logout())}>
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  )
}
