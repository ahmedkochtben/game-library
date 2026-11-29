import { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import GameCard from './GameCard.jsx'

function avgRatingOf(game) {
  const reviews = game.reviews || []
  return reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0
}

export default function GameList({ onEdit, onOpen, favoritesOnly = false }) {
  const allGames = useSelector((state) => state.games)
  const games = useMemo(
    () => (favoritesOnly ? allGames.filter((g) => g.favorite) : allGames),
    [allGames, favoritesOnly],
  )
  const [query, setQuery] = useState('')
  const [platformFilter, setPlatformFilter] = useState('Toutes')
  const [sortBy, setSortBy] = useState('title')

  const platforms = useMemo(
    () => ['Toutes', ...new Set(games.map((g) => g.platform))],
    [games],
  )

  const visibleGames = useMemo(() => {
    let list = games.filter((g) => {
      const matchesQuery =
        g.title.toLowerCase().includes(query.trim().toLowerCase()) ||
        g.genre.toLowerCase().includes(query.trim().toLowerCase())
      const matchesPlatform = platformFilter === 'Toutes' || g.platform === platformFilter
      return matchesQuery && matchesPlatform
    })

    list = [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating-desc') return avgRatingOf(b) - avgRatingOf(a)
      return a.title.localeCompare(b.title)
    })

    return list
  }, [games, query, platformFilter, sortBy])

  const totalValue = useMemo(
    () => games.reduce((sum, g) => sum + Number(g.price || 0), 0),
    [games],
  )

  return (
    <section className="game-list-section">
      <div className="game-list-header">
        <div className="stats-row">
          <div className="stat-pill">
            <span className="stat-num">{games.length}</span>
            <span className="stat-label">{favoritesOnly ? 'favoris' : 'jeux'}</span>
          </div>
          <div className="stat-pill">
            <span className="stat-num">{totalValue.toFixed(2)} €</span>
            <span className="stat-label">valeur totale</span>
          </div>
          <div className="stat-pill">
            <span className="stat-num">{platforms.length - 1}</span>
            <span className="stat-label">plateformes</span>
          </div>
        </div>

        <div className="filters-row">
          <input
            className="input search-input"
            type="search"
            placeholder="🔎 Rechercher un titre ou un genre…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="input"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
          >
            {platforms.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select className="input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="title">Trier : titre (A-Z)</option>
            <option value="price-asc">Trier : prix croissant</option>
            <option value="price-desc">Trier : prix décroissant</option>
            <option value="rating-desc">Trier : mieux notés</option>
          </select>
        </div>
      </div>

      {visibleGames.length === 0 ? (
        <div className="empty-state">
          <div className="empty-emoji">{favoritesOnly ? '💔' : '🕹️'}</div>
          <p>
            {favoritesOnly
              ? "Aucun favori pour l'instant — clique sur le cœur d'un jeu pour l'ajouter ici."
              : 'Aucun jeu ne correspond à ta recherche.'}
          </p>
        </div>
      ) : (
        <div className="game-grid">
          {visibleGames.map((game) => (
            <GameCard key={game.id} game={game} onEdit={onEdit} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  )
}
