// ═══════════════════════════════════════════════════════════════
// App.jsx — Atelier J2-1 : découper en composants
// ═══════════════════════════════════════════════════════════════
// Depuis le J1, l'app a grandi : elle affiche maintenant les albums ET
// leurs pistes (le back renvoie les pistes avec chaque album). Mais tout
// est encore entassé. On a commencé le ménage en extrayant `AlbumCard`
// (regarde components/AlbumCard.jsx, c'est ton MODÈLE). À toi d'extraire
// les deux composants qui manquent.
//
// 🔧 À TOI DE JOUER ICI : extraire `AlbumList` (voir plus bas).
// 🔧 Et dans components/AlbumCard.jsx : extraire `TrackList`.
//
// ℹ️ Refactoring = on range le code SANS changer ce que l'utilisateur voit.
//    L'écran doit rester identique à la fin.
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import AlbumCard from './components/AlbumCard';
import './App.css';

const API_URL = 'http://localhost:4000';

export default function App() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/albums`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Le serveur a répondu ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setAlbums(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="status">Chargement des albums…</p>;
  }

  if (error) {
    return (
      <div className="status status--error">
        <p>Impossible de joindre l'API : {error}</p>
      </div>
    );
  }

  return (
    <main className="app">
      <h1>🎧 TuneLab</h1>

      {/* ─── 🔧 À TOI DE JOUER #1 — extraire `AlbumList` ─────────
          Ce <ul> + le .map qui rend les <AlbumCard> ont leur place dans
          un composant à eux. Crée `components/AlbumList.jsx` qui reçoit
          `albums` en prop et fait ce rendu, puis remplace tout ce bloc
          par : <AlbumList albums={albums} />.
          → Inspire-toi de la façon dont AlbumCard reçoit sa prop. */}
      <ul className="album-list">
        {albums.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </ul>
    </main>
  );
}
