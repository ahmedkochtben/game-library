import { useMemo } from 'react'
import { useSelector } from 'react-redux'

function groupBy(list, key) {
  const map = new Map()
  list.forEach((item) => {
    map.set(item[key], (map.get(item[key]) || 0) + 1)
  })
  return [...map.entries()].sort((a, b) => b[1] - a[1])
}

export default function Stats() {
  const games = useSelector((state) => state.games)

  const stats = useMemo(() => {
    const totalValue = games.reduce((sum, g) => sum + Number(g.price || 0), 0)
    const avgPrice = games.length ? totalValue / games.length : 0
    const favoriteCount = games.filter((g) => g.favorite).length
    const allReviews = games.flatMap((g) => g.reviews || [])
    const avgRating = allReviews.length
      ? allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length
      : 0

    const byGenre = groupBy(games, 'genre')
    const byPlatform = groupBy(games, 'platform')

    const topRated = [...games]
      .map((g) => ({
        ...g,
        avg: g.reviews?.length ? g.reviews.reduce((s, r) => s + r.rating, 0) / g.reviews.length : 0,
      }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 3)

    return { totalValue, avgPrice, favoriteCount, avgRating, byGenre, byPlatform, topRated, reviewCount: allReviews.length }
  }, [games])

  const maxGenre = Math.max(1, ...stats.byGenre.map(([, n]) => n))
  const maxPlatform = Math.max(1, ...stats.byPlatform.map(([, n]) => n))

  return (
    <section className="stats-page">
      <h2 className="page-title">📊 Statistiques de la bibliothèque</h2>

      <div className="stats-cards">
        <div className="stat-card">
          <span className="stat-card-num">{games.length}</span>
          <span className="stat-card-label">jeux au total</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-num">{stats.totalValue.toFixed(2)} €</span>
          <span className="stat-card-label">valeur de la collection</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-num">{stats.avgPrice.toFixed(2)} €</span>
          <span className="stat-card-label">prix moyen</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-num">❤️ {stats.favoriteCount}</span>
          <span className="stat-card-label">favoris</span>
        </div>
        <div className="stat-card">
          <span className="stat-card-num">⭐ {stats.avgRating ? stats.avgRating.toFixed(1) : '—'}</span>
          <span className="stat-card-label">note moyenne ({stats.reviewCount} avis)</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="chart-card">
          <h3>Répartition par genre</h3>
          <div className="bar-chart">
            {stats.byGenre.map(([label, value]) => (
              <div className="bar-row" key={label}>
                <span className="bar-label">{label}</span>
                <div className="bar-track">
                  <div className="bar-fill bar-fill-violet" style={{ width: `${(value / maxGenre) * 100}%` }} />
                </div>
                <span className="bar-value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Répartition par plateforme</h3>
          <div className="bar-chart">
            {stats.byPlatform.map(([label, value]) => (
              <div className="bar-row" key={label}>
                <span className="bar-label">{label}</span>
                <div className="bar-track">
                  <div className="bar-fill bar-fill-cyan" style={{ width: `${(value / maxPlatform) * 100}%` }} />
                </div>
                <span className="bar-value">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card top-rated-card">
          <h3>🏆 Top des jeux les mieux notés</h3>
          {stats.topRated.length === 0 ? (
            <p className="reviews-empty">Pas encore assez d'avis.</p>
          ) : (
            <ul className="top-rated-list">
              {stats.topRated.map((g, i) => (
                <li key={g.id}>
                  <span className="top-rank">#{i + 1}</span>
                  <img src={g.image} alt={g.title} />
                  <div className="top-rated-info">
                    <strong>{g.title}</strong>
                    <span>{g.avg ? g.avg.toFixed(1) : '—'} ★</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
