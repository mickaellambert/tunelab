// ═══════════════════════════════════════════════════════════════
// routes/auth.js — CORRIGÉ — Authentification (J3, atelier 1)
// ═══════════════════════════════════════════════════════════════
// POST /auth/register — créer un compte avec un mot de passe HACHÉ
// (bcrypt), et ne JAMAIS renvoyer le hash au client.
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

  // 1. Un compte existe-t-il déjà avec cet email ?
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ error: "Un compte existe déjà avec cet email" });
  }

  // 2. On hache le mot de passe (10 = coût de calcul, le sel est inclus).
  const passwordHash = await bcrypt.hash(password, 10);

  // 3. On crée le user avec le HASH, jamais le mot de passe en clair.
  const user = await prisma.user.create({
    data: { email, password: passwordHash },
  });

  // 4. On répond 201, en retirant le hash de la réponse (toPublicUser).
  res.status(201).json(toPublicUser(user));
});

export default router;
