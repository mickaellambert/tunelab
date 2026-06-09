# Design — J2 Atelier 1 « Composants & props » (TuneLab, module CESI)

Date : 2026-06-09
Statut : validé

## Contexte

J2 = journée React. Le matin, cours sur les bases de React (composants, props,
state). L'après-midi, deux ateliers corrigés. Cet atelier (le 1er) porte sur les
**composants et les props** : décomposer en composants réutilisables.

Public : 2e année, bon niveau, débutants React (ils ont fait le J1 = brancher un
front React minimal sur l'API TuneLab : `fetch` + liste d'albums + CORS).

## Objectif

Transformer une app monolithique (tout est inline dans `App.jsx`) en un arbre de
composants qui se passent des données via les **props** :
`App → AlbumList → AlbumCard → TrackList`.

## Décisions

1. **Livraison par branches** (convention étendue pour 2 ateliers/jour) :
   - `j2/workshop1/start` → `j2/workshop1/solution`.
   - `j2/workshop1/start` dérive de `j1/solution`.
   - Garde-fou Git : ne jamais créer de branche `j2` ni `j2/workshop1` « seules ».

2. **Version riche** : l'app affiche déjà les albums ET leurs pistes. Le back
   `GET /albums` est enrichi (`include: { tracks: true }`) pour renvoyer chaque
   album avec ses pistes. Fourni, identique sur les deux branches.

3. **Pédagogie « un modèle + réplication »** :
   - `AlbumCard` est **fourni** comme modèle d'extraction (composant feuille qui
     reçoit `album` en prop).
   - L'élève écrit lui-même `AlbumList` (extraction côté parent : sortir le `.map`
     de `App`) et `TrackList` (extraction côté enfant : sortir les pistes de
     `AlbumCard`). Deux directions d'extraction → le pattern props se renforce.
   - Guidage **léger** (intention + un indice, pas de trous pré-remplis) : on
     laisse réfléchir (public bon niveau).

4. **Refactoring à comportement constant** : l'app affiche pareil avant/après.
   Point pédagogique : un bon refactoring ne change pas le comportement visible.

5. **État de `j2/workshop1/start`** :
   - `App.jsx` : `fetch` + état (hérité J1) ; le `.map` rend déjà `<AlbumCard>`
     mais reste **inline dans App** (à extraire → `AlbumList`).
   - `components/AlbumCard.jsx` (fourni) : reçoit `album`, affiche la carte **et
     ses pistes inline** (`album.tracks.map`, à extraire → `TrackList`).

6. **`j2/workshop1/solution`** : `App` rend `<AlbumList albums={albums} />` ;
   `AlbumList` map vers `AlbumCard` ; `AlbumCard` rend `<TrackList tracks={…} />`.

7. **Bonus** : `formatDuration` (`320` → `5:20`) dans `TrackList`, et compteur de
   pistes sur `AlbumCard` (`album.tracks.length`). Rien d'autre.

8. **Livrables** : branches `j2/workshop1/{start,solution}` + consignes markdown
   (tutoiement, style DevConnect) à copier dans Notion. Consignes non versionnées.

## Hors scope (réservé à l'atelier 2)

State local, formulaires, écriture (POST). L'atelier 1 est **pur props**, aucun
nouvel état, aucune mutation.
