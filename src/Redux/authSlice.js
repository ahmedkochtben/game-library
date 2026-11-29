import { createSlice } from '@reduxjs/toolkit'

// Authentification "front-end only" : aucune API n'est appelée, la session est
// simplement conservée dans le navigateur (localStorage) afin de rester connecté
// après un rafraîchissement de page. Démo pédagogique — ne pas utiliser tel quel
// en production (pas de hachage de mot de passe, pas de vrai back-end).
const STORAGE_KEY = 'game-library::session'

function avatarFor(username) {
  // Avatars générés dynamiquement et libres de droits (DiceBear, open source, MIT).
  return `https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(username)}&backgroundType=gradientLinear`
}

function loadSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const initialState = {
  user: loadSession(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: {
      reducer(state, action) {
        state.user = action.payload
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload))
        } catch {
          /* stockage indisponible (navigation privée…) : on continue quand même */
        }
      },
      prepare(username, { guest = false } = {}) {
        const cleanName = (username || '').trim() || 'Invité'
        return {
          payload: {
            username: cleanName,
            avatar: avatarFor(cleanName),
            guest,
            joinedAt: new Date().toISOString(),
          },
        }
      },
    },
    logout(state) {
      state.user = null
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch {
        /* no-op */
      }
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
