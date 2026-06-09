// ═══════════════════════════════════════════════════════════════
// App.jsx — CORRIGÉ — Atelier J2-1 : découper en composants
// ═══════════════════════════════════════════════════════════════
// Après refactoring, App ne s'occupe plus QUE de la donnée (fetch + état)
// et délègue tout l'affichage à <AlbumList>. L'arbre de composants est :
//   App → AlbumList → AlbumCard → TrackList
// Chaque composant reçoit ses données par les props.
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import AlbumList from './components/AlbumList';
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
      <AlbumList albums={albums} />
    </main>
  );
}
