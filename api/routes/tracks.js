// ═══════════════════════════════════════════════════════════════
// routes/tracks.js — Les routes REST de la ressource "tracks"
// ═══════════════════════════════════════════════════════════════
//   GET    /tracks        → lire la liste
//   GET    /tracks/:id    → lire une piste précise
//   POST   /tracks        → créer une piste (rattachée à un album)
//   PUT    /tracks/:id    → modifier une piste
//   DELETE /tracks/:id    → supprimer une piste
// ═══════════════════════════════════════════════════════════════

import express from 'express';
import { z } from 'zod';
import { prisma } from '../prisma/client.js';

const router = express.Router();

// Une piste DOIT être rattachée à un album existant : `albumId` est
// donc obligatoire à la création.
const TrackSchema = z.object({
  title:    z.string().min(1, 'Le titre est obligatoire'),
  duration: z.number().int().positive('La durée doit être un nombre de secondes positif'),
  albumId:  z.number().int().positive("L'album est obligatoire"),
});

// ─── GET /tracks (liste) ───────────────────────────────────────
router.get('/', async (req, res) => {
  const tracks = await prisma.track.findMany();
  res.json(tracks);
});

// ─── GET /tracks/:id (détail) ──────────────────────────────────
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const track = await prisma.track.findUnique({ where: { id } });

  if (!track) {
    return res.status(404).json({ error: 'Piste non trouvée' });
  }

  res.json(track);
});

// ─── POST /tracks (création) ───────────────────────────────────
router.post('/', async (req, res) => {
  const result = TrackSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  // On vérifie que l'album visé existe vraiment avant de créer la
  // piste, sinon on créerait une piste pointant vers le vide.
  const album = await prisma.album.findUnique({ where: { id: result.data.albumId } });
  if (!album) {
    return res.status(400).json({ error: "L'album visé n'existe pas" });
  }

  const track = await prisma.track.create({ data: result.data });
  res.status(201).json(track);
});

// ─── PUT /tracks/:id (modification) ────────────────────────────
router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);

  const result = TrackSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: result.error.issues[0].message });
  }

  const existing = await prisma.track.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: 'Piste non trouvée' });
  }

  await prisma.track.update({ where: { id }, data: result.data });
  res.status(204).send();
});

// ─── DELETE /tracks/:id (suppression) ──────────────────────────
router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);

  const existing = await prisma.track.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: 'Piste non trouvée' });
  }

  await prisma.track.delete({ where: { id } });
  res.status(204).send();
});

export default router;
