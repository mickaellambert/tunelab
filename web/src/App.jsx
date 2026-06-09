// ═══════════════════════════════════════════════════════════════
// App.jsx — CORRIGÉ — Le front React qui consomme l'API TuneLab
// ═══════════════════════════════════════════════════════════════
// Ce corrigé contient :
//   • le CŒUR de l'atelier : charger les albums (fetch) et les afficher ;
//   • le BONUS 1 (chargement / erreur), repéré par les marqueurs « 🎁 BONUS 1 ».
//
// Si tu compares avec ton code : tout ce qui n'est pas marqué « 🎁 BONUS »
// fait partie du cœur attendu. Les bonus 2 (pistes) et 3 (AbortController)
// sont détaillés dans les consignes Notion, pas ici, pour garder ce fichier lisible.
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import './App.css';

// Adresse de notre API. Le back tourne sur le port 4000, le front (cette
// page) sur le port 5173 → deux origines différentes. C'est exactement
// ce qui déclenche CORS côté serveur (cf. index.js du back).
const API_URL = 'http://localhost:4000';

export default function App() {
  // `useState` crée une variable que React surveille : quand on la
  // change (via sa fonction `setXxx`), React redessine l'écran tout seul.
  const [albums, setAlbums] = useState([]);     // les données reçues de l'API
  const [loading, setLoading] = useState(true); // 🎁 BONUS 1 — requête en cours ?
  const [error, setError] = useState(null);     // 🎁 BONUS 1 — message si ça a planté

  // `useEffect(..., [])` exécute le code UNE fois, juste après le premier
  // affichage du composant. C'est l'endroit idiomatique pour un appel réseau.
  // Le tableau de dépendances vide `[]` = "ne relance jamais".
  useEffect(() => {
    fetch(`${API_URL}/albums`)
      .then((response) => {
        // 🎁 BONUS 1 — `fetch` ne lève PAS d'erreur sur un statut 404/500 :
        // on le vérifie nous-mêmes. `response.ok` est vrai pour les 2xx.
        if (!response.ok) {
          throw new Error(`Le serveur a répondu ${response.status}`);
        }
        return response.json(); // transforme le corps JSON en objet JS
      })
      .then((data) => {
        setAlbums(data); // on range les albums → React réaffiche
      })
      // 🎁 BONUS 1 — on attrape les pépins (serveur éteint, CORS, throw ci-dessus)
      .catch((err) => {
        setError(err.message);
      })
      // 🎁 BONUS 1 — dans tous les cas, le chargement est terminé
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // ─── 🎁 BONUS 1 — affichages conditionnels selon l'état ──────
  if (loading) {
    return <p className="status">Chargement des albums…</p>;
  }

  if (error) {
    return (
      <div className="status status--error">
        <p>Impossible de joindre l'API : {error}</p>
        <p>Le serveur back est-il bien lancé sur {API_URL} ?</p>
      </div>
    );
  }

  // ─── CŒUR — l'affichage de la liste ──────────────────────────
  return (
    <main className="app">
      <h1>🎧 TuneLab</h1>
      <p className="subtitle">{albums.length} albums chargés depuis l'API</p>

      <ul className="album-list">
        {/* On transforme chaque album en un élément de liste. La `key` aide
            React à suivre chaque élément efficacement (toujours une valeur
            unique et stable, ici l'id renvoyé par la base). */}
        {albums.map((album) => (
          <li key={album.id} className="album-card">
            <span className="album-title">{album.title}</span>
            <span className="album-meta">{album.artist} · {album.year}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
