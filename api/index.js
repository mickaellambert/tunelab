import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import albumsRouter from './routes/albums.js';
import tracksRouter from './routes/tracks.js';

const app = express();

const PORT = Number(process.env.PORT) || 4000;

// Journal des requêtes : affiche dans CE terminal chaque appel reçu par l'API.
// Très pratique pour voir le dialogue client → serveur en direct (et, pendant
// l'atelier CORS, constater que le serveur reçoit bien la requête même quand le
// navigateur en bloque la réponse).
app.use((req, res, next) => {
  console.log(`→ ${req.method} ${req.url}`);
  next();
});

// ═══════════════════════════════════════════════════════════════
// CORS — autoriser le front (autre origine) à appeler cette API
// ═══════════════════════════════════════════════════════════════
// Notre API tourne sur http://localhost:4000.
// Le front React tournera sur http://localhost:5173 (Vite).
// Ce sont DEUX ORIGINES différentes (le port change). Par sécurité,
// un navigateur BLOQUE par défaut une page d'une origine qui appelle
// une API d'une autre origine : c'est la règle "Same-Origin Policy".
//
// 💡 Sans la ligne ci-dessous, le `fetch` du front partirait bien,
//    le serveur répondrait bien... mais le NAVIGATEUR jetterait la
//    réponse et afficherait une erreur "blocked by CORS policy".
//    Le middleware `cors()` ajoute les en-têtes qui disent au
//    navigateur "j'autorise les autres origines à me parler".
//
// (Pour l'atelier on autorise tout le monde. En prod, on restreint
//  aux origines de confiance : cors({ origin: 'https://mon-front.fr' }).)
// ═══════════════════════════════════════════════════════════════
app.use(cors());

// Permet à Express de lire le JSON reçu dans le body des requêtes
// (sans ça, req.body serait `undefined` sur les POST/PUT).
app.use(express.json());

// ─── Route d'accueil ───────────────────────────────────────────
// Un simple point d'entrée pour vérifier d'un coup d'œil que l'API
// répond (ouvre http://localhost:4000 dans le navigateur).
app.get('/', (req, res) => {
  res.json({
    name: 'TuneLab API',
    message: 'Bienvenue 🎧 — voir /albums et /tracks',
  });
});

// ─── Branchement des routeurs ──────────────────────────────────
// Tout ce qui commence par /albums part dans routes/albums.js,
// tout ce qui commence par /tracks part dans routes/tracks.js.
app.use('/albums', albumsRouter);
app.use('/tracks', tracksRouter);

app.listen(PORT, () => {
  console.log(`✅ API TuneLab lancée sur http://localhost:${PORT}`);
});
