# Design — J3 Journée Authentification (TuneLab, module CESI)

Date : 2026-06-09
Statut : validé (design global) ; ateliers cadrés un par un ensuite

## Contexte

J3 = journée full-auth. Le matin : cours sur l'authentification et JWT.
L'après-midi : deux ateliers corrigés. Transposition de l'approche DevConnect J4
(bcrypt, JWT, middleware) sur TuneLab — sauf que TuneLab n'a **aucune auth** au
départ (on construit de zéro, on ne sécurise pas de l'existant).

Public : 2e année, bon niveau. Ils ont fait J1 (front↔API, CORS), J2-1
(composants/props), J2-2 (state, formulaire, POST, lifting state up).

## Décisions globales

1. **Périmètre back-centré** (option A) : on construit/sécurise l'API d'auth,
   testée au Thunder Client. L'intégration front (login UI, envoi du token) =
   ouverture / J4. Conséquence assumée : après protection, le formulaire du J2
   reçoit un `401` (normal, dit dans les consignes).

2. **Possession au cœur** (option B) : les albums appartiennent à leur créateur
   (`userId` sur `Album`). Introduit l'autorisation (401 ≠ 403). Ressuscite la
   leçon de migration « colonne obligatoire sur table peuplée ».

3. **Migration-piège = raccourci dev + explication prod** (option A) : vivre le
   refus de Prisma, prendre le raccourci dev (`rm dev.db` + reseed), expliquer la
   vraie stratégie prod (nullable → backfill → NOT NULL) en encadré, sans la coder.

4. **Guidage** : plomberie **fournie** (helpers JWT `signTokenFor` / `toPublicUser`,
   middleware `authenticate` / `requireAuth`) ; endpoints + protection **écrits par
   l'élève**. `register` (atelier 1) sert de **modèle** à `login` (atelier 2).

5. **Branches** : `j3/workshop1/{start,solution}` (= `j2/workshop2/solution`) et
   `j3/workshop2/{start,solution}`. Garde-fou : pas de branche `j3` ni
   `j3/workshop1` « seules ».

6. **Stack** : `bcrypt`, `jsonwebtoken`, `JWT_SECRET` dans `.env`. Payload JWT
   `{ sub: userId }` (claim standard), expiration 24h.

7. **`register` ne renvoie pas de token** : on s'inscrit (201 + user sans hash),
   puis on se connecte séparément (atelier 2) pour obtenir un token.

## Atelier 1 — Inscription (mot de passe haché)

- Fourni : modèle `User` + migration, `RegisterSchema` (Zod), helper
  `toPublicUser` (anti-fuite du hash), routeur `auth` branché.
- Élève : corps de `POST /auth/register` → check email (409), `bcrypt.hash`,
  `create`, renvoyer `toPublicUser(user)` (201, sans hash).
- Seed : un user de démo (`demo@tunelab.fr` / `demo`, haché).
- Tests Thunder Client : 201 sans password ; doublon email → 409 ; invalide → 400.

## Atelier 2 — Connexion, JWT & possession

- Fourni : `signTokenFor` (`jwt.sign`), middleware `authenticate` / `requireAuth`.
- Élève :
  1. `POST /auth/login` (modèle = `register`) : `bcrypt.compare` (401), JWT.
  2. `userId` sur `Album` → migration-piège → raccourci dev + reseed (albums
     assignés au user de démo).
  3. Protéger `POST`/`DELETE /albums` avec `requireAuth` ; `POST` enregistre
     `userId: req.user.id` ; `DELETE` vérifie la possession (403 sinon).
- Tests Thunder Client : login → token ; POST sans token → 401 ; avec token →
  201 (rattaché) ; DELETE album d'un autre → 403 ; le sien → 204.

## Hors scope (ouverture / J4)

Front auth (login/register UI, stockage + envoi du token, refresh token),
rôles/permissions avancés, vraie migration prod codée, email de bienvenue.
