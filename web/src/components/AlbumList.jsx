// ═══════════════════════════════════════════════════════════════
// AlbumList.jsx — CORRIGÉ — la liste des albums
// ═══════════════════════════════════════════════════════════════
// Reçoit `albums` en prop et rend un <AlbumCard> par album. C'est ici
// que vit le `.map` (et donc la `key`), pas dans App.
// ═══════════════════════════════════════════════════════════════

import AlbumCard from './AlbumCard';

export default function AlbumList({ albums }) {
  return (
    <ul className="album-list">
      {albums.map((album) => (
        <AlbumCard key={album.id} album={album} />
      ))}
    </ul>
  );
}
