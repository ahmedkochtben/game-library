import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../Redux/authSlice.js'
import { pushToast } from '../Redux/uiSlice.js'

// Photos libres de droits (Lorem Picsum) pour la bannière de l'écran de connexion —
// même principe que le hero de l'app, pur CSS, aucun JavaScript requis.
const LOGIN_PHOTOS = [
  'https://picsum.photos/seed/login-arcade/1600/1200',
  'https://picsum.photos/seed/login-setup/1600/1200',
  'https://picsum.photos/seed/login-neon/1600/1200',
]

export default function Login() {
  const dispatch = useDispatch()
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!username.trim() || !password.trim()) {
      setError('Merci de renseigner un pseudo et un mot de passe.')
      return
    }
    if (password.trim().length < 4) {
      setError('Le mot de passe doit contenir au moins 4 caractères.')
      return
    }

    setLoading(true)
    // Petit délai simulé pour donner un vrai ressenti "connexion en cours".
    window.setTimeout(() => {
      dispatch(login(username))
      dispatch(pushToast(`Bienvenue, ${username.trim()} ! 👋`))
      setLoading(false)
    }, 500)
  }

  const handleGuest = () => {
    dispatch(login('Invité', { guest: true }))
    dispatch(pushToast('Connecté en mode invité 👤'))
  }

  return (
    <div className="auth-screen">
      <div className="auth-slideshow" aria-hidden="true">
        {LOGIN_PHOTOS.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </div>
      <div className="auth-overlay" />

      <div className="auth-card">
        <div className="auth-brand">
          <span className="auth-brand-badge">🎮</span>
          <div>
            <h1>Game Library</h1>
            <p>Ta collection de jeux, gérée avec Redux Toolkit.</p>
          </div>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'signin' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => setMode('signin')}
          >
            Connexion
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => setMode('signup')}
          >
            Inscription
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Pseudo</span>
            <input
              className="input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ex: ProGamer42"
              autoComplete="username"
              required
            />
          </label>

          <label className="field">
            <span>Mot de passe</span>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
              required
            />
          </label>

          {error && <div className="auth-error">⚠️ {error}</div>}

          <button type="submit" className="btn btn-primary btn-submit" disabled={loading}>
            {loading ? 'Connexion…' : mode === 'signin' ? '🔐 Se connecter' : '✨ Créer mon compte'}
          </button>
        </form>

        <div className="auth-divider"><span>ou</span></div>

        <button type="button" className="btn btn-ghost btn-submit" onClick={handleGuest}>
          👤 Continuer en invité
        </button>

        <p className="auth-hint">
          Démo pédagogique — n'importe quel pseudo / mot de passe (4+ caractères) fonctionne,
          aucune donnée n'est envoyée à un serveur.
        </p>
      </div>
    </div>
  )
}
