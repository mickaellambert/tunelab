// ═══════════════════════════════════════════════════════════════
// routes/albums.js — Les routes REST de la ressource "albums"
// ═══════════════════════════════════════════════════════════════
// Une ressource REST = un type d'objet (ici un album) qu'on manipule
// via les verbes HTTP :
//   GET    /albums          → lire la liste
//   GET    /albums/:id      → lire un album précis
//   POST   /albums          → créer un album
//   PUT    /albums/:id      → modifier un album
//   DELETE /albums/:id      → supprimer un album
//   GET    /albums/:id/tracks → lire les pistes d'un album (relation)
//
// Toutes ces routes sont déjà écrites et fonctionnelles : c'est le
// back de référence. Côté front, cet après-midi, vous n'utiliserez
// au départ que `GET /albums`.
// ═══════════════════════════════════════════════════════════════

import express from 'express';
import { z } from 'zod';
import { prisma } from '../prisma/client.js';
import { requireAuth } from '../middleware/authenticate.js';

const router = express.Router();

// ─── Validation du body (Zod) ──────────────────────────────────
// On ne fait jamais confiance aux données reçues du client. Zod
// vérifie la forme du body et renvoie des messages d'erreur clairs.
const AlbumSchema = z.object({
  title:  z.string().min(1, 'Le titre est obligatoire'),
  artist: z.string().min(1, "L'artiste est obligatoire"),
  year:   z.number().int().gte(1900, 'Année invalide').lte(2100, 'Année invalide'),
});

// ─── GET /albums (liste) ───────────────────────────────────────
// `include: { tracks: true }` → chaque album est renvoyé AVEC son tableau
// de pistes. Le front reçoit donc tout en un seul appel (pas besoin d'un
// second fetch par album).
router.get('/', async (req, res) => {
  const albums = await prisma.album.findMany({
    include: { tracks: true },
  });
  res.json(albums);
});

// ─── GET /albums/:id (détail) ──────────────────────────────────
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const album = await prisma.album.findUnique({ where: { id } });

  if (!album) {
    return res.status(404).json({ error: 'Album non trouvé' });
  }

  res.json(album);
});

// ─── GET /albums/:id/tracks (pistes d'un album) ────────────────
// Route "imbriquée" : les pistes d'un album précis. C'est le cœur
// d'une relation 1-N exposée en REST.
router.get('/:id/tracks', async (req, res) => {
  const albumId = Number(req.params.id);

  const album = await prisma.album.findUnique({ where: { id: albumId } });
  if (!album) {
    return res.status(404).json({ error: 'Album non trouvé' });
  }

  const tracks = await prisma.track.findMany({ where: { albumId } });
  res.json(tracks);
});

// ─── POST /albums (création) ───────────────────────────────────
// Protégée par requireAuth : il faut un token valide. L'album créé
// appartient à l'utilisateur connecté (req.user, posé par le middleware).
router.post('/', requireAuth, async (req, res) => {
  const result = AlbumSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  // On rattache l'album à son créateur via userId.
  const album = await prisma.album.create({
    data: { ...result.data, userId: req.user.id },
    include: { tracks: true },
  });
  res.status(201).json(album);
});

// ─── PUT /albums/:id (modification) ────────────────────────────
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);

  const result = AlbumSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const existing = await prisma.album.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: 'Album non trouvé' });
  }

  await prisma.album.update({ where: { id }, data: result.data });
  res.status(204).send();
});

// ─── DELETE /albums/:id (suppression) ──────────────────────────
// Protégée par requireAuth + vérification de POSSESSION : on ne peut
// supprimer que SES propres albums.
router.delete('/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);

  const existing = await prisma.album.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: 'Album non trouvé' });
  }

  // 401 (pas connecté) vs 403 (connecté MAIS pas le propriétaire) : deux
  // choses différentes. Ici on est connecté (requireAuth) ; reste à
  // vérifier que l'album est bien à nous.
  if (existing.userId !== req.user.id) {
    return res.status(403).json({ error: "Ce n'est pas ton album" });
  }

  // Grâce à `onDelete: Cascade` dans le schéma, les pistes de l'album
  // sont supprimées automatiquement avec lui.
  await prisma.album.delete({ where: { id } });
  res.status(204).send();
});

export default router;
