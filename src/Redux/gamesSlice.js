import { createSlice, nanoid } from '@reduxjs/toolkit'

// Photos libres de droits (Lorem Picsum — picsum.photos, utilisable librement y compris en
// commercial, aucune attribution requise). Un seed différent par jeu donne une image stable
// et distincte à chaque rechargement.
const cover = (seed) => `https://picsum.photos/seed/${seed}/600/780`

const seedReviews = (entries) =>
  entries.map(([author, rating, comment]) => ({ id: nanoid(), author, rating, comment }))

const initialState = [
  {
    id: 'g1',
    title: 'Nebula Drift',
    genre: 'Course',
    platform: 'PC',
    price: 39.99,
    image: cover('nebula-drift'),
    favorite: true,
    reviews: seedReviews([
      ['Yassine', 5, 'Sensations de vitesse incroyables, les circuits sont superbes.'],
      ['Mariem', 4, "Un peu dur au début mais très satisfaisant une fois maîtrisé."],
    ]),
  },
  {
    id: 'g2',
    title: 'Shadow Keep',
    genre: 'Action-RPG',
    platform: 'PlayStation 5',
    price: 59.99,
    image: cover('shadow-keep'),
    favorite: false,
    reviews: seedReviews([
      ['Omar', 5, 'Le meilleur Action-RPG de l’année, direction artistique superbe.'],
    ]),
  },
  {
    id: 'g3',
    title: 'Pixel Siege',
    genre: 'Stratégie',
    platform: 'Nintendo Switch',
    price: 24.99,
    image: cover('pixel-siege'),
    favorite: false,
    reviews: seedReviews([['Ines', 4, 'Parfait pour les parties rapides en déplacement.']]),
  },
  {
    id: 'g4',
    title: 'Chrono Runner',
    genre: 'Plateforme',
    platform: 'Xbox Series X',
    price: 29.99,
    image: cover('chrono-runner'),
    favorite: true,
    reviews: seedReviews([
      ['Sami', 5, 'Level design génial, chaque niveau surprend.'],
      ['Nour', 3, 'Sympa mais un peu court.'],
    ]),
  },
  {
    id: 'g5',
    title: 'Abyss Protocol',
    genre: 'Horreur',
    platform: 'PC',
    price: 44.99,
    image: cover('abyss-protocol'),
    favorite: false,
    reviews: seedReviews([['Khalil', 5, 'Ambiance terrifiante, à jouer la nuit avec un casque.']]),
  },
  {
    id: 'g6',
    title: 'Solar Clash',
    genre: 'FPS',
    platform: 'PlayStation 5',
    price: 69.99,
    image: cover('solar-clash'),
    favorite: false,
    reviews: seedReviews([
      ['Rania', 4, 'Multijoueur nerveux et bien équilibré.'],
      ['Firas', 5, 'Le mode compétitif est top.'],
    ]),
  },
]

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {
    // Ajoute un nouveau jeu avec un id généré automatiquement (nanoid, déjà fourni par
    // Redux Toolkit — aucune dépendance supplémentaire nécessaire).
    addGame: {
      reducer(state, action) {
        state.push(action.payload)
      },
      prepare(game) {
        return { payload: { id: nanoid(), favorite: false, reviews: [], ...game } }
      },
    },
    // Supprime un jeu à partir de son id.
    deleteGame(state, action) {
      return state.filter((game) => game.id !== action.payload)
    },
    // Modifie les informations d'un jeu existant (fusionne les nouveaux champs).
    updateGame(state, action) {
      const index = state.findIndex((game) => game.id === action.payload.id)
      if (index !== -1) {
        state[index] = { ...state[index], ...action.payload }
      }
    },
    // Ajoute / retire un jeu des favoris.
    toggleFavorite(state, action) {
      const game = state.find((g) => g.id === action.payload)
      if (game) game.favorite = !game.favorite
    },
    // Ajoute un avis (note + commentaire) sur un jeu.
    addReview: {
      reducer(state, action) {
        const game = state.find((g) => g.id === action.payload.gameId)
        if (game) {
          if (!game.reviews) game.reviews = []
          game.reviews.push(action.payload.review)
        }
      },
      prepare(gameId, { author, rating, comment }) {
        return {
          payload: {
            gameId,
            review: { id: nanoid(), author: author || 'Anonyme', rating, comment },
          },
        }
      },
    },
  },
})

export const { addGame, deleteGame, updateGame, toggleFavorite, addReview } = gamesSlice.actions
export default gamesSlice.reducer
