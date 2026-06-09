// ═══════════════════════════════════════════════════════════════
// TrackList.jsx — CORRIGÉ — la liste des pistes d'un album
// ═══════════════════════════════════════════════════════════════
// Reçoit `tracks` en prop et rend une puce par piste. Composant feuille,
// réutilisable pour n'importe quel tableau de pistes.
// ═══════════════════════════════════════════════════════════════

export default function TrackList({ tracks }) {
  return (
    <div className="track-list">
      {tracks.map((track) => (
        <span key={track.id} className="track">{track.title}</span>
      ))}
    </div>
  );
}
