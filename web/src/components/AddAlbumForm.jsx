// ═══════════════════════════════════════════════════════════════
// AddAlbumForm.jsx — CORRIGÉ — formulaire de création d'album
// ═══════════════════════════════════════════════════════════════
// Trois champs CONTRÔLÉS (chacun a son state). À la soumission, on POST
// vers l'API, et au succès on PRÉVIENT le parent (`onAlbumCreated`).
// ═══════════════════════════════════════════════════════════════

import { useState } from 'react';

const API_URL = 'http://localhost:4000';

export default function AddAlbumForm({ onAlbumCreated }) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [year, setYear] = useState('');
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);

    const response = await fetch(`${API_URL}/albums`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // ⚠️ `year` vient d'un <input> : c'est une chaîne. L'API l'attend en
      // nombre → on convertit avec Number(year).
      body: JSON.stringify({ title, artist, year: Number(year) }),
    });

    if (!response.ok) {
      const data = await response.json();
      setError(data.error); // message d'erreur renvoyé par le serveur (400)
      return;
    }

    const album = await response.json();
    onAlbumCreated(album); // on prévient le parent
    setTitle('');
    setArtist('');
    setYear('');
  }

  return (
    <form className="add-album-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Titre"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        className="input"
        placeholder="Artiste"
        value={artist}
        onChange={(event) => setArtist(event.target.value)}
      />
      <input
        className="input"
        placeholder="Année"
        value={year}
        onChange={(event) => setYear(event.target.value)}
      />

      <button type="submit">Ajouter</button>

      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
