// ═══════════════════════════════════════════════════════════════
// App.jsx — Le front React qui consomme l'API TuneLab
// ═══════════════════════════════════════════════════════════════
// Objectif de l'atelier : prouver que le navigateur (le CLIENT) sait
// aller chercher des données auprès de notre API Express (le SERVEUR)
// et les afficher. C'est tout le principe de l'architecture
// client-serveur, vu en vrai.
//
// Le composant gère TROIS états possibles à l'écran :
//   1. on est en train de charger     → "Chargement…"
//   2. une erreur s'est produite       → message d'erreur
//   3. les données sont arrivées       → la liste des albums
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import './App.css';

// Adresse de notre API. Le back tourne sur le port 4000, le front (cette
// page) sur le port 5173 → deux origines différentes. C'est exactement
// ce qui déclenche CORS côté serveur (cf. index.js du back).
const API_URL = 'http://localhost:4000';

export default function App() {
  // ─── Les "états" (state) du composant ────────────────────────
  // `useState` crée une variable que React surveille : quand on la
  // change (via sa fonction `setXxx`), React redessine l'écran tout seul.
  const [albums, setAlbums] = useState([]);     // les données reçues de l'API
  const [loading, setLoading] = useState(true); // vrai tant que la requête est en cours
  const [error, setError] = useState(null);     // un message si ça a planté

  // ─── L'effet : aller chercher les données au chargement ──────
  // `useEffect(..., [])` exécute le code UNE fois, juste après le premier
  // affichage du composant. C'est l'endroit idiomatique pour lancer un
  // appel réseau. Le tableau de dépendances vide `[]` = "ne relance jamais".
  useEffect(() => {
    fetch(`${API_URL}/albums`)
      .then((response) => {
        // `fetch` ne lève PAS d'erreur sur un statut 404/500 : il faut le
        // vérifier nous-mêmes. `response.ok` est vrai pour les statuts 2xx.
        if (!response.ok) {
          throw new Error(`Le serveur a répondu ${response.status}`);
        }
        return response.json(); // transforme le corps JSON en objet JS
      })
      .then((data) => {
        setAlbums(data); // on range les albums → React réaffiche
      })
      .catch((err) => {
        // On arrive ici si le serveur est éteint, si CORS bloque, ou si on
        // a jeté l'erreur ci-dessus.
        setError(err.message);
      })
      .finally(() => {
        setLoading(false); // dans tous les cas, on a fini de charger
      });
  }, []);

  // ─── Rendu : on choisit quoi afficher selon l'état ───────────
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
