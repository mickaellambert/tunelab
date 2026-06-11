// ═══════════════════════════════════════════════════════════════
// prisma/seed.js — Peupler la base avec des données de départ
// ═══════════════════════════════════════════════════════════════
// "Seed" = semer. Ce script insère quelques albums et pistes pour
// qu'on ait des données à afficher dès le premier lancement (sinon
// l'API renverrait des listes vides et le front afficherait du vide).
//
// On le lance avec :  npx prisma db seed
// (Prisma sait quel fichier lancer grâce à la clé "prisma.seed" du
//  package.json.)
//
// 💡 Idempotence : on vide les tables avant d'insérer, pour que
//    relancer le seed reparte toujours du même état propre (et ne
//    crée pas de doublons).
// ═══════════════════════════════════════════════════════════════

import bcrypt from 'bcrypt';
import { prisma } from './client.js';

async function main() {
  // On supprime d'abord les pistes, PUIS les albums : une piste
  // référence un album (clé étrangère), donc on retire les "enfants"
  // avant les "parents".
  await prisma.track.deleteMany();
  await prisma.album.deleteMany();
  await prisma.user.deleteMany();

  // Un compte de démo pour tester l'auth. Le mot de passe `demo` est
  // HACHÉ avant d'être stocké (jamais en clair).
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@tunelab.fr',
      password: await bcrypt.hash('demo', 10),
    },
  });

  // Les albums seedés appartiennent au user de démo (J3 : possession).
  const discovery = await prisma.album.create({
    data: {
      title: 'Discovery',
      artist: 'Daft Punk',
      year: 2001,
      userId: demoUser.id,
      tracks: {
        create: [
          { title: 'One More Time', duration: 320 },
          { title: 'Aerodynamic', duration: 212 },
          { title: 'Digital Love', duration: 301 },
        ],
      },
    },
  });

  const rumours = await prisma.album.create({
    data: {
      title: 'Rumours',
      artist: 'Fleetwood Mac',
      year: 1977,
      userId: demoUser.id,
      tracks: {
        create: [
          { title: 'Dreams', duration: 257 },
          { title: 'The Chain', duration: 271 },
          { title: 'Go Your Own Way', duration: 218 },
        ],
      },
    },
  });

  await prisma.album.create({
    data: {
      title: 'Random Access Memories',
      artist: 'Daft Punk',
      year: 2013,
      userId: demoUser.id,
      tracks: {
        create: [
          { title: 'Get Lucky', duration: 369 },
          { title: 'Instant Crush', duration: 337 },
          { title: 'Lose Yourself to Dance', duration: 353 },
        ],
      },
    },
  });

  console.log(`🌱 Seed terminé : 3 albums (dont "${discovery.title}", "${rumours.title}") + 1 user de démo (demo@tunelab.fr / demo).`);
}

main()
  .catch((error) => {
    console.error('❌ Erreur pendant le seed :', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
