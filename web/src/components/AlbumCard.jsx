// ═══════════════════════════════════════════════════════════════
// AlbumCard.jsx — TON MODÈLE D'EXTRACTION (fourni)
// ═══════════════════════════════════════════════════════════════
// Voici à quoi ressemble un composant extrait proprement :
//   • c'est une fonction qui retourne du JSX ;
//   • elle reçoit ses données par les PROPS (ici `album`), grâce à la
//     déstructuration dans la signature : function AlbumCard({ album }) ;
//   • le parent l'utilise comme une balise : <AlbumCard album={...} />.
//
// Étudie-le : tu vas refaire EXACTEMENT ce geste pour `AlbumList` (dans
// App.jsx) et pour `TrackList` (juste en dessous, dans ce fichier).
// ═══════════════════════════════════════════════════════════════

export default function AlbumCard({ album }) {
  return (
    <li className="album-card">
      <span className="album-title">{album.title}</span>
      <span className="album-meta">{album.artist} · {album.year}</span>

      {/* ─── 🔧 À TOI DE JOUER #2 — extraire `TrackList` ─────────
          Ce bloc qui liste les pistes mérite son propre composant.
          Crée `components/TrackList.jsx` qui reçoit `tracks` en prop et
          rend cette liste, puis remplace ce <div> par :
          <TrackList tracks={album.tracks} />.
          → Même geste que pour AlbumCard, mais la prop s'appelle `tracks`. */}
      <div className="track-list">
        {album.tracks.map((track) => (
          <span key={track.id} className="track">{track.title}</span>
        ))}
      </div>
    </li>
  );
}
