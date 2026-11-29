import { configureStore } from '@reduxjs/toolkit'
import gamesReducer from './gamesSlice.js'
import authReducer from './authSlice.js'
import uiReducer from './uiSlice.js'

const store = configureStore({
  reducer: {
    games: gamesReducer,
    auth: authReducer,
    ui: uiReducer,
  },
})

export default store
