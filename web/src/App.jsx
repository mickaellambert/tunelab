// ═══════════════════════════════════════════════════════════════
// App.jsx — Atelier J2-2 : ajouter un formulaire de création
// ═══════════════════════════════════════════════════════════════
// On ajoute un <AddAlbumForm> au-dessus de la liste. Quand l'utilisateur
// crée un album, il faut que la LISTE se mette à jour. Mais c'est `App`
// qui détient la liste (`albums`), pas le formulaire. Le formulaire devra
// donc PRÉVENIR `App` (c'est le « lifting state up »).
//
// 🔧 À TOI DE JOUER (côté parent) : zone #3, plus bas.
// 🔧 Le reste du travail est dans components/AddAlbumForm.jsx.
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

  // ─── 🔧 À TOI DE JOUER #3 — le « lifting state up » (côté parent) ──
  //   Écris une fonction `handleAlbumCreated(album)` qui ajoute l'album
  //   reçu à la liste : setAlbums([...albums, album]).
  //   Puis passe-la au formulaire ci-dessous :
  //     <AddAlbumForm onAlbumCreated={handleAlbumCreated} />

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
      <AddAlbumForm />
      <AlbumList albums={albums} />
    </main>
  );
}
