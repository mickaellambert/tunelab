// ═══════════════════════════════════════════════════════════════
// AddAlbumForm.jsx — formulaire de création d'album
// ═══════════════════════════════════════════════════════════════
// Le champ `title` ci-dessous est TON MODÈLE de « champ contrôlé » :
//   • un state qui détient la valeur du champ (`title` / `setTitle`) ;
//   • l'input affiche ce state (`value={title}`) et le met à jour à chaque
//     frappe (`onChange={...setTitle(...)}`).
// C'est ça, un champ contrôlé : React est la SEULE source de vérité de ce
// qu'il y a dans l'input.
//
// À toi de répliquer ce pattern pour `artist` et `year`, puis d'écrire la
// soumission.
// ═══════════════════════════════════════════════════════════════

import { useState } from 'react';

export default function AddAlbumForm() {
  const [title, setTitle] = useState('');

  // ─── 🔧 À TOI DE JOUER #1 — répliquer pour `artist` et `year` ─────
  //   Ajoute un state + un input contrôlé pour chacun, sur le modèle de
  //   `title` (state ci-dessus, input dans le <form> plus bas).

  function handleSubmit(event) {
    event.preventDefault();
    // ─── 🔧 À TOI DE JOUER #2 — la soumission ────────────────────
    //   1. récupère onAlbumCreated en prop (signature de la fonction).
    //   2. construis le body : { title, artist, year: Number(year) }
    //      ⚠️ un <input> renvoie une CHAÎNE. L'API attend `year` en NOMBRE.
    //         → convertis avec Number(year).
    //   3. fetch POST sur `http://localhost:4000/albums` :
    //        method: 'POST',
    //        headers: { 'Content-Type': 'application/json' },
    //        body: JSON.stringify(...)
    //   4. si la réponse n'est PAS ok → lis { error } et affiche-le
    //      (prévois un state `error`).
    //   5. sinon → onAlbumCreated(albumCréé), puis vide les champs.
  }

  return (
    <form className="add-album-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Titre"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      {/* ─── 🔧 À TOI DE JOUER #1 — ajoute ici les champs `Artiste` et
          `Année`, contrôlés exactement comme `Titre` ci-dessus. */}

      <button type="submit">Ajouter</button>
    </form>
  );
}
