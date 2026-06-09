// ═══════════════════════════════════════════════════════════════
// App.jsx — Brancher le front sur l'API TuneLab
// ═══════════════════════════════════════════════════════════════
// Suis les zones « 🔧 À TOI DE JOUER ». Le corrigé est sur la
// branche j1/solution (à ne regarder qu'en dernier recours).
// Les consignes pas à pas sont dans Notion (atelier J1).
//
// ℹ️ Au départ, ton éditeur (ESLint) va signaler `useState`, `useEffect`
//    et `API_URL` comme « définis mais jamais utilisés ». C'est NORMAL :
//    ils ne sont pas encore employés. Ces alertes disparaîtront au fur et
//    à mesure que tu remplis les zones ci-dessous.
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import './App.css';

// L'adresse de notre API (le back tourne sur le port 4000).
const API_URL = 'http://localhost:4000';

export default function App() {
  // ─── 🔧 À TOI DE JOUER #1 — l'état des albums ────────────────
  //   Il te faut une variable d'état pour stocker les albums reçus de
  //   l'API. Au départ : aucune donnée.
  //   → Quel hook crée un état ?


  // ─── 🔧 À TOI DE JOUER #2 — charger les albums au montage ────
  //   Au premier affichage SEULEMENT, va chercher les albums sur
  //   `${API_URL}/albums`, décode la réponse, et range-les dans ton state.
  //   → Quel hook se lance « une fois, au montage » ? Quel tableau de
  //     dépendances signifie « une seule fois » ?
  //   → fetch(...) renvoie une promesse ; pense à `.then()` et `.json()`.


  return (
    <main className="app">
      <h1>🎧 TuneLab</h1>

      {/* ─── 🔧 À TOI DE JOUER #3 — afficher la liste ───────────
          Parcours tes albums (.map) et produis une carte par album.
          Respecte cette structure pour que le style fonctionne :

            <ul className="album-list">
              <li className="album-card">                  ← une par album
                <span className="album-title">{album.title}</span>
                <span className="album-meta">{album.artist} · {album.year}</span>
              </li>
            </ul>

          → Comment React identifie-t-il chaque élément d'une liste ? (key) */}
      <p className="subtitle">(ici s'affichera la liste des albums)</p>
    </main>
  );
}
