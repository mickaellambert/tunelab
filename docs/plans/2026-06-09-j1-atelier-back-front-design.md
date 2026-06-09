# Design — Atelier J1 « Connecter un back à un front » (TuneLab, module CESI)

Date : 2026-06-09
Statut : validé

## Contexte

Module CESI 3 jours « API REST & architecture client-serveur ». Public : 2ᵉ année,
bon niveau dev, mais **débutants React total**. Le matin du J1, les étudiants
construisent une API Express in-memory (atelier externe). L'après-midi, ils
branchent un front React sur l'API TuneLab (Express + Prisma + SQLite, ressources
`albums` / `tracks`). L'app TuneLab grandit sur les 3 jours (J2 = React, J3 = auth).

## Objectif de l'atelier

Faire vivre l'architecture client-serveur : un front React qui affiche la liste
d'albums servie par l'API, et surtout **le mur CORS rencontré et résolu par les
étudiants eux-mêmes**, pour ancrer que CORS est une responsabilité du serveur.

## Décisions

1. **Livraison par branches Git** (repo `tunelab`, app continue sur 3 jours) :
   - `j1/start` : `api/` complet **sauf `cors`** · `web/` scaffoldé, `App.jsx` = squelette guidé. Les étudiants travaillent ici.
   - `j1/solution` : `api/` complet **+ `cors`** · `web/` avec `App.jsx` complet. Corrigé.
   - Filiation future : `j1/solution` ≡ `j2/start` (par merge). Seules les 2 branches J1 sont créées maintenant.
   - Le matin, l'app finale est montrée sur la branche la plus avancée comme « destination ».

2. **Back fourni complet, sauf CORS** : seule chose absente de `j1/start`. Les
   étudiants font `npm install cors` + `app.use(cors())` quand le mur apparaît.
   Message clé : **CORS se règle côté serveur, pas côté front**.

3. **Front tapé par les étudiants, en place dans un squelette guidé** : `App.jsx`
   de `j1/start` contient en-têtes `═══`, marqueurs `🔧 À TOI DE JOUER`, consignes +
   indices au-dessus de chaque zone, sections `// ✅ À tester`. Style DevConnect.

4. **Périmètre (strict minimum + bonus)** :
   - Cœur : `fetch` GET `/albums` → affichage liste (titre/artiste/année) → moment CORS.
   - Bonus 1 : états chargement + erreur (pattern réaliste d'un `fetch`).
   - Bonus 2 : afficher les pistes d'un album via `/albums/:id/tracks`.

5. **Pas de découpage en composants, pas de formulaire/POST** : composants, props,
   écriture = J2. Front volontairement simple, focalisé sur la communication back↔front.

6. **Deux livrables** :
   - `CONSIGNES.md` : porte d'entrée de l'atelier, **non versionné**, contenu copié dans Notion.
   - Guide in-code : les commentaires pédagogiques du squelette `App.jsx`.

7. **J3** : l'approche auth de DevConnect (bcrypt, JWT, middleware) sera réappliquée
   à TuneLab. À brainstormer le moment venu.

## Diff exact `start` → `solution`

Minimal, pour une comparaison lisible :
- `api/index.js` : `solution` ajoute `app.use(cors())` (+ l'import).
- `api/package.json` : `solution` ajoute `cors` en dépendance.
- `web/src/App.jsx` : `start` = squelette troué ; `solution` = complet (avec bonus balisés `// 🎁 BONUS`).
- Tout le reste (routes, schéma Prisma, seed, CSS, `main.jsx`) : identique et fourni sur les deux branches.

## Hors scope

Composants React, props, state au-delà de `useState` simple, formulaires, POST,
auth, tests automatisés. Réservés aux jours suivants.
