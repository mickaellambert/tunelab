// ═══════════════════════════════════════════════════════════════
// App.jsx — Brancher le front sur l'API TuneLab
// ═══════════════════════════════════════════════════════════════
// Suis les zones « 🔧 À TOI DE JOUER ». Le corrigé est sur la
// branche j1/solution (à ne regarder qu'en dernier recours).
// Les consignes pas à pas sont dans Notion (atelier J1).
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import './App.css';

// L'adresse de notre API (le back tourne sur le port 4000).
const API_URL = 'http://localhost:4000';

export default function App() {
  // ─── 🔧 À TOI DE JOUER #1 — l'état des albums ────────────────
  //   Crée un état `albums`, initialisé à un tableau vide.
  //   Indice :  const [albums, setAlbums] = useState(/* ? */);


  // ─── 🔧 À TOI DE JOUER #2 — charger les albums au montage ────
  //   Dans un  useEffect(() => { ... }, [])  :
  //     1. fetch(`${API_URL}/albums`)
  //     2. .then((response) => response.json())
  //     3. .then((data) => setAlbums(data))
  //   Indice : le tableau de dépendances vide [] = « une seule fois,
  //   juste après le premier affichage ».


  return (
    <main className="app">
      <h1>🎧 TuneLab</h1>

      {/* ─── 🔧 À TOI DE JOUER #3 — afficher la liste ───────────
          Remplace le paragraphe ci-dessous par une
          <ul className="album-list"> qui parcourt `albums` avec
          .map(...). Pour chaque album, une <li className="album-card"> :
            <span className="album-title">{album.title}</span>
            <span className="album-meta">{album.artist} · {album.year}</span>
          ⚠️ N'oublie pas  key={album.id}  sur le <li>. */}
      <p className="subtitle">(ici s'affichera la liste des albums)</p>
    </main>
  );
}
