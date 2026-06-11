// ═══════════════════════════════════════════════════════════════
// App.jsx — CORRIGÉ — Atelier J2-2 : formulaire de création
// ═══════════════════════════════════════════════════════════════
// App détient la liste `albums`. Le formulaire le PRÉVIENT (via la prop
// `onAlbumCreated`) quand un album est créé, et App met à jour la liste.
// C'est le « lifting state up » : l'état vit dans le parent, l'enfant
// remonte l'info par un callback.
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import AddAlbumForm from './components/AddAlbumForm';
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

  // Le formulaire appelle cette fonction avec l'album créé : on l'ajoute
  // à la liste, et React réaffiche tout seul.
  function handleAlbumCreated(album) {
    setAlbums([...albums, album]);
  }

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
      <AddAlbumForm onAlbumCreated={handleAlbumCreated} />
      <AlbumList albums={albums} />
    </main>
  );
}
