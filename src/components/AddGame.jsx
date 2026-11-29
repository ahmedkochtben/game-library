import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addGame } from '../Redux/gamesSlice.js'
import { pushToast } from '../Redux/uiSlice.js'

const GENRES = ['Action-RPG', 'FPS', 'Stratégie', 'Course', 'Plateforme', 'Horreur', 'Aventure', 'Sport']
const PLATFORMS = ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'Mobile']

const emptyForm = { title: '', genre: GENRES[0], platform: PLATFORMS[0], price: '', image: '' }

function randomCover() {
  const seed = Math.random().toString(36).slice(2, 10)
  return `https://picsum.photos/seed/${seed}/600/780`
}

export default function AddGame() {
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.price) return

    dispatch(
      addGame({
        title: form.title.trim(),
        genre: form.genre,
        platform: form.platform,
        price: Number(form.price),
        image: form.image.trim() || randomCover(),
      }),
    )

    dispatch(pushToast(`« ${form.title.trim()} » ajouté à la bibliothèque ✅`))
    setForm(emptyForm)
    setOpen(false)
  }

  return (
    <section className="add-game-card">
      <button className="add-game-toggle" onClick={() => setOpen((v) => !v)}>
        <span>{open ? '✖ Fermer' : '➕ Ajouter un jeu'}</span>
      </button>

      {open && (
        <form className="add-game-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="field">
              <span>Titre</span>
              <input
                className="input"
                type="text"
                value={form.title}
                onChange={update('title')}
                placeholder="Ex: Starlight Odyssey"
                required
              />
            </label>

            <label className="field">
              <span>Genre</span>
              <select className="input" value={form.genre} onChange={update('genre')}>
                {GENRES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Plateforme</span>
              <select className="input" value={form.platform} onChange={update('platform')}>
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Prix (€)</span>
              <input
                className="input"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={update('price')}
                placeholder="39.99"
                required
              />
            </label>

            <label className="field field-wide">
              <span>Image (URL — laisse vide pour une image aléatoire libre de droits)</span>
              <input
                className="input"
                type="url"
                value={form.image}
                onChange={update('image')}
                placeholder="https://…"
              />
            </label>
          </div>

          {form.image ? (
            <div className="preview-row">
              <img className="preview-thumb" src={form.image} alt="Aperçu" />
              <span className="preview-label">Aperçu de l'image</span>
            </div>
          ) : null}

          <button type="submit" className="btn btn-primary btn-submit">
            🎮 Ajouter à la bibliothèque
          </button>
        </form>
      )}
    </section>
  )
}
