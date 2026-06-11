# Design — J2 Atelier 2 « State & formulaire (POST) » (TuneLab, module CESI)

Date : 2026-06-09
Statut : validé

## Contexte

J2 = journée React. Atelier 2 (l'après-midi, après l'atelier 1 « composants &
props »). Porte sur le **state** et l'**écriture** vers l'API.

Public : 2e année, bon niveau, débutants React. Ils ont fait l'atelier 1
(arbre `App → AlbumList → AlbumCard → TrackList`, props maîtrisées).

## Objectif

Ajouter un **formulaire de création d'album** : champs contrôlés (state), `POST`
vers l'API, et le nouvel album **remonte à `App`** qui met la liste à jour
(lifting state up).

## Décisions

1. **Branches** : `j2/workshop2/start` (= `j2/workshop1/solution`) →
   `j2/workshop2/solution`.

2. **Data flow = lifting state up** : `App` détient `albums`. `AddAlbumForm`
   reçoit `onAlbumCreated` en prop ; au succès du `POST`, il appelle
   `onAlbumCreated(album)` et `App` ajoute l'album à son state. **Pas** de
   re-fetch (évoqué en remarque seulement).

3. **Pédagogie « un modèle + réplication »** (comme l'atelier 1) :
   - Fourni dans `start` : le squelette JSX du formulaire + **un champ déjà
     contrôlé** (`title`) comme modèle du pattern `value`/`onChange`/state.
   - L'élève **réplique** les champs `artist` et `year`, puis écrit la **logique
     de soumission** lui-même. Guidage léger (on laisse réfléchir).

4. **L'élève écrit les DEUX côtés** : le `onSubmit` dans `AddAlbumForm` ET
   `handleAlbumCreated` + le passage de prop dans `App`. C'est le cœur du
   « lifting state up », il le câble en entier.

5. **Validation / erreurs = serveur source de vérité** : peu de validation
   client ; au `400`, afficher le **message d'erreur du serveur** sous le form.
   **Point de vigilance guidé** : les `<input>` renvoient des **chaînes**, l'API
   attend `year` en **nombre** → convertir avec `Number(year)` avant le `POST`.

6. **Soumission** : `onSubmit` → `preventDefault` → body JSON (avec `year`
   converti) → `POST /albums` → succès : `onAlbumCreated(album)` + reset du
   formulaire ; échec `400` : afficher le message.

7. **Bonus — supprimer un album** : bouton sur `AlbumCard` → `DELETE /albums/:id`
   → `onAlbumDeleted(id)` qui **traverse `AlbumList`** jusqu'à `App`, lequel
   retire l'album du state. Même pattern (mutation + callback), sur 2 niveaux.

8. **Livrables** : branches `j2/workshop2/{start,solution}` + consignes markdown
   (tutoiement, style DevConnect) à copier dans Notion. Consignes non versionnées.

## Prépare le J3

L'auth viendra protéger `POST /albums` (et le `DELETE`) : « seul un utilisateur
connecté peut créer/supprimer un album ».

## Hors scope

Validation client riche, édition (PUT), état de soumission (bouton désactivé),
optimistic update. Évoqués en « pour aller plus loin » au mieux.
