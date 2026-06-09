// ═══════════════════════════════════════════════════════════════
// AlbumCard.jsx — CORRIGÉ — une carte album
// ═══════════════════════════════════════════════════════════════
// Reçoit `album` en prop, affiche ses infos, et délègue l'affichage des
// pistes à <TrackList>. Plus aucune logique de piste ici : AlbumCard ne
// sait pas COMMENT on rend une piste, il passe juste les données.
// ═══════════════════════════════════════════════════════════════

import TrackList from './TrackList';

export default function AlbumCard({ album }) {
  return (
    <li className="album-card">
      <span className="album-title">{album.title}</span>
      <span className="album-meta">{album.artist} · {album.year}</span>
      <TrackList tracks={album.tracks} />
    </li>
  );
}
