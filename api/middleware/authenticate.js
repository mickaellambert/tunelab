// ═══════════════════════════════════════════════════════════════
// middleware/authenticate.js — Authentification par JWT (FOURNI)
// ═══════════════════════════════════════════════════════════════
// Deux middlewares :
//
//  • `authenticate` — branché globalement dans index.js. Il lit le header
//    `Authorization: Bearer <jwt>`, vérifie la signature + l'expiration
//    (`jwt.verify`), et attache l'utilisateur correspondant à `req.user`.
//    Si pas de token / token invalide → `req.user` reste `undefined`
//    (il ne bloque rien tout seul, il renseigne juste « qui es-tu »).
//
//  • `requireAuth` — à poser SUR les routes à protéger. Il renvoie 401
//    si `req.user` est absent.
//
// Tu n'as pas à modifier ce fichier : tu vas l'UTILISER (cf. consignes).
// ═══════════════════════════════════════════════════════════════

import jwt from 'jsonwebtoken';
import { prisma } from '../prisma/client.js';

export async function authenticate(req, res, next) {
  const header = req.header('Authorization');

  if (header && header.startsWith('Bearer ')) {
    const token = header.slice('Bearer '.length);

    try {
      // jwt.verify vérifie la signature ET l'expiration. Si le token est
      // bidon ou expiré, ça lève une erreur → on l'attrape et on n'attache
      // simplement personne (req.user reste undefined → 401 via requireAuth).
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await prisma.user.findUnique({ where: { id: payload.sub } });
      if (user) {
        req.user = user;
      }
    } catch {
      // Token invalide ou expiré → on ne fait rien (réponse 401 plus loin).
    }
  }

  next();
}

export function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Authentification requise" });
  }
  next();
}
