// ═══════════════════════════════════════════════════════════════
// prisma/client.js — Une seule instance Prisma partagée (singleton)
// ═══════════════════════════════════════════════════════════════
// On crée UNE SEULE fois le client Prisma ici, et on l'importe partout
// dans l'app (dans chaque fichier de routes).
//
// 💡 Pourquoi ne pas faire `new PrismaClient()` dans chaque fichier ?
//    Parce que chaque `new PrismaClient()` ouvre une NOUVELLE connexion
//    à la base. En multipliant les instances, on gaspille des ressources
//    et on peut atteindre la limite de connexions (typiquement en dev,
//    quand nodemon recharge le serveur à chaque sauvegarde).
//
// → Pour utiliser Prisma dans un fichier :
//     import { prisma } from '../prisma/client.js';
//     const albums = await prisma.album.findMany();
// ═══════════════════════════════════════════════════════════════

import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();
