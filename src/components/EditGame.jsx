import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateGame } from '../Redux/gamesSlice.js'
import { pushToast } from '../Redux/uiSlice.js'

const GENRES = ['Action-RPG', 'FPS', 'Stratégie', 'Course', 'Plateforme', 'Horreur', 'Aventure', 'Sport']
const PLATFORMS = ['PC', 'PlayStation 5', 'Xbox Series X', 'Nintendo Switch', 'Mobile']

export default function EditGame({ game, onClose }) {
  const dispatch = useDispatch()
  const [form, setForm] = useState(null)

  // Charge les informations du jeu sélectionné dans le formulaire dès qu'il change.
  useEffect(() => {
    if (game) setForm({ ...game })
  }, [game])

  if (!game || !form) return null

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(
      updateGame({
        id: form.id,
        title: form.title.trim(),
        genre: form.genre,
        platform: form.platform,
        price: Number(form.price),
        image: form.image.trim(),
      }),
    )
    dispatch(pushToast(`« ${form.title.trim()} » mis à jour 💾`))
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>✏️ Modifier « {game.title} »</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer">
            ✖
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="field">
              <span>Titre</span>
              <input className="input" type="text" value={form.title} onChange={update('title')} required />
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
                required
              />
            </label>

            <label className="field field-wide">
              <span>Image (URL)</span>
              <input className="input" type="url" value={form.image} onChange={update('image')} />
            </label>
          </div>

          {form.image ? <img className="preview-thumb modal-preview" src={form.image} alt="Aperçu" /> : null}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary">
              💾 Enregistrer les modifications
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
