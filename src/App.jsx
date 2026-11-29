import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import './App.css'
import AddGame from './components/AddGame.jsx'
import GameList from './components/GameList.jsx'
import EditGame from './components/EditGame.jsx'
import GameDetail from './components/GameDetail.jsx'
import Login from './components/Login.jsx'
import Navbar from './components/Navbar.jsx'
import Stats from './components/Stats.jsx'
import Profile from './components/Profile.jsx'
import ToastHost from './components/ToastHost.jsx'

// Photos libres de droits (Lorem Picsum) pour la bannière du haut — défilent en fondu
// continu, en pur CSS (voir .hero-slideshow dans App.css), aucun JavaScript requis.
const HERO_PHOTOS = [
  'https://picsum.photos/seed/arcade-neon/1600/700',
  'https://picsum.photos/seed/controller-glow/1600/700',
  'https://picsum.photos/seed/esports-arena/1600/700',
  'https://picsum.photos/seed/retro-console/1600/700',
]

function LibraryHero() {
  return (
    <header className="game-hero">
      <div className="hero-slideshow" aria-hidden="true">
        {HERO_PHOTOS.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-badge">Redux Toolkit · TP6</span>
        <h1>🎮 Game Library</h1>
        <p>Gérez votre collection de jeux vidéo en temps réel — store Redux, actions, reducers.</p>
      </div>
    </header>
  )
}

export default function App() {
  const user = useSelector((state) => state.auth.user)
  const view = useSelector((state) => state.ui.view)
  const theme = useSelector((state) => state.ui.theme)

  const [editingGame, setEditingGame] = useState(null)
  const [detailGame, setDetailGame] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  if (!user) {
    return (
      <>
        <Login />
        <ToastHost />
      </>
    )
  }

  const openEditFromDetail = (game) => {
    setDetailGame(null)
    setEditingGame(game)
  }

  return (
    <div className="app-bg">
      <Navbar />

      {view === 'library' && <LibraryHero />}

      <main className="game-content" key={view}>
        <div className="view-transition">
          {view === 'library' && (
            <>
              <AddGame />
              <GameList onEdit={setEditingGame} onOpen={setDetailGame} />
            </>
          )}

          {view === 'favorites' && (
            <>
              <h2 className="page-title">❤️ Mes jeux favoris</h2>
              <GameList favoritesOnly onEdit={setEditingGame} onOpen={setDetailGame} />
            </>
          )}

          {view === 'stats' && <Stats />}

          {view === 'profile' && <Profile />}
        </div>
      </main>

      <footer className="app-footer">Game Library — propulsé par React &amp; Redux Toolkit</footer>

      <EditGame game={editingGame} onClose={() => setEditingGame(null)} />
      <GameDetail game={detailGame} onClose={() => setDetailGame(null)} onEdit={openEditFromDetail} />
      <ToastHost />
    </div>
  )
}
