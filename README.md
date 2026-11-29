# TP6 — Redux Toolkit (Game Library App) — Pro Edition

Gestion d'une collection de jeux vidéo avec **Redux Toolkit**, enrichie d'une interface
moderne, d'une authentification, de plusieurs écrans et de fonctionnalités dynamiques.

## Fonctionnalités Redux Toolkit (cœur du TP)
- `src/Redux/store.js` — `configureStore()` avec 3 reducers (`games`, `auth`, `ui`)
- `src/Redux/gamesSlice.js` — `createSlice()` avec `addGame`, `deleteGame`, `updateGame`,
  `toggleFavorite`, `addReview`
- `src/Redux/authSlice.js` — `login`, `logout` (session persistée en `localStorage`)
- `src/Redux/uiSlice.js` — `setView`, `toggleTheme`, `pushToast`, `dismissToast`
- `GameList.jsx` + `GameCard.jsx` — affichage (`useSelector`)
- `AddGame.jsx` / `EditGame.jsx` — formulaires (`useDispatch`)

## Fonctionnalités ajoutées (au-delà de l'énoncé)
- **Connexion / Inscription** avec écran dédié, avatar généré dynamiquement, mode invité,
  et session conservée après rafraîchissement.
- **Navigation multi-écrans** : Bibliothèque, Favoris, Statistiques, Profil — avec
  transitions animées entre les vues.
- **Favoris** : bouton cœur sur chaque jeu, écran dédié, compteur dans la navbar.
- **Fiche détaillée par jeu** (clic sur une carte) : notes en étoiles, avis des joueurs,
  formulaire pour en ajouter un nouveau.
- **Statistiques** : valeur totale, note moyenne, répartition par genre/plateforme
  (graphiques en barres), top 3 des jeux les mieux notés.
- **Thème clair / sombre** basculable et mémorisé.
- **Notifications (toasts)** centralisées pour chaque action (ajout, modification,
  suppression, avis, connexion).
- **Photos libres de droits** (Lorem Picsum pour les jeux et les bannières, DiceBear pour
  les avatars) — aucune clé d'API requise, aucune attribution nécessaire.

## Lancer le projet
```bash
npm install
npm run dev
```

## Déploiement Vercel
```bash
npm run build
```
Importer le dossier sur vercel.com (Framework preset : Vite).
