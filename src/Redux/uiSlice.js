import { createSlice } from '@reduxjs/toolkit'

const THEME_KEY = 'game-library::theme'

function loadTheme() {
  try {
    return window.localStorage.getItem(THEME_KEY) || 'dark'
  } catch {
    return 'dark'
  }
}

const initialState = {
  theme: loadTheme(), // 'dark' | 'light'
  view: 'library', // 'library' | 'favorites' | 'stats' | 'profile'
  toasts: [],
}

let toastId = 0

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setView(state, action) {
      state.view = action.payload
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(THEME_KEY, state.theme)
      } catch {
        /* no-op */
      }
    },
    pushToast: {
      reducer(state, action) {
        state.toasts.push(action.payload)
      },
      prepare(message, variant = 'success') {
        toastId += 1
        return { payload: { id: toastId, message, variant } }
      },
    },
    dismissToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    },
  },
})

export const { setView, toggleTheme, pushToast, dismissToast } = uiSlice.actions
export default uiSlice.reducer
