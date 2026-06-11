// ═══════════════════════════════════════════════════════════════
// routes/auth.js — Authentification (J3)
// ═══════════════════════════════════════════════════════════════
// Atelier 1 : POST /auth/register — créer un compte avec un mot de
// passe HACHÉ (bcrypt), et ne JAMAIS renvoyer le hash au client.
//
// Le schéma de validation et le helper anti-fuite sont fournis. À toi
// d'écrire le corps de la route (zone 🔧 À TOI DE JOUER).
// ═══════════════════════════════════════════════════════════════

import express from 'express';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import { prisma } from '../prisma/client.js';

const router = express.Router();

const RegisterSchema = z.object({
  email:    z.email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
});

// Retire le hash du password avant de renvoyer un user au client.
// (Pattern « strip-après » : on a l'objet complet, on enlève le champ sensible.)
function toPublicUser(user) {
  const { password, ...publicUser } = user;
  return publicUser;
}

// ─── POST /auth/register ───────────────────────────────────────
router.post('/register', async (req, res) => {
  const result = RegisterSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }
  const { email, password } = result.data;

  // ─── 🔧 À TOI DE JOUER — l'inscription ───────────────────────
  //   1. Vérifie qu'aucun user n'a déjà cet `email` (prisma.user.findUnique).
  //      Si oui → res.status(409).json({ error: '...' }).
  //   2. Hache le mot de passe : await bcrypt.hash(password, 10).
  //   3. Crée le user : prisma.user.create({ data: { email, password: hash } }).
  //   4. Réponds 201 avec toPublicUser(user) — ⚠️ JAMAIS le hash en clair.
  //
  // (Détail des étapes dans les consignes Notion.)
  res.status(501).json({ error: "Inscription pas encore implémentée" });
});

export default router;
