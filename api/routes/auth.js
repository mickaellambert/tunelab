// ═══════════════════════════════════════════════════════════════
// routes/auth.js — Authentification (J3)
// ═══════════════════════════════════════════════════════════════
// Atelier 1 (fait) : POST /auth/register — compte + mot de passe haché.
// Atelier 2 (à faire) : POST /auth/login — vérifier le mot de passe et
//   émettre un JWT. Le schéma `LoginSchema` et le helper `signTokenFor`
//   sont fournis ; à toi d'écrire le handler (zone 🔧 À TOI DE JOUER).
// ═══════════════════════════════════════════════════════════════

import express from 'express';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../prisma/client.js';

const router = express.Router();

const RegisterSchema = z.object({
  email:    z.email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit faire au moins 6 caractères'),
});

const LoginSchema = z.object({
  email:    z.email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
});

// Retire le hash du password avant de renvoyer un user au client.
// (Pattern « strip-après » : on a l'objet complet, on enlève le champ sensible.)
function toPublicUser(user) {
  const { password, ...publicUser } = user;
  return publicUser;
}

// Construit un JWT signé pour un user. Le payload contient `sub` (= l'id
// du user, claim standard JWT). Le token expire dans 24h.
function signTokenFor(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: '24h' });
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

// ─── POST /auth/login ──────────────────────────────────────────
router.post('/login', async (req, res) => {
  const result = LoginSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }
  const { email, password } = result.data;

  // ─── 🔧 À TOI DE JOUER — la connexion (calque-toi sur register) ──
  //   1. Trouve le user par son email (prisma.user.findUnique).
  //   2. S'il n'existe pas → 401 « Identifiants invalides ».
  //   3. Compare le mot de passe au hash : await bcrypt.compare(password, user.password).
  //      ⚠️ JAMAIS `user.password === password` : en base c'est un HASH.
  //      Si invalide → 401 (même message : on ne dit pas si c'est l'email
  //      ou le mot de passe qui est faux).
  //   4. Réponds { token: signTokenFor(user.id), user: toPublicUser(user) }.
  res.status(501).json({ error: "Connexion pas encore implémentée" });
});

export default router;
