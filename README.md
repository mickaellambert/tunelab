# 🎧 TuneLab

Application support du module CESI **« API REST & architecture client-serveur »**.
Un catalogue d'albums et de pistes, construit progressivement sur 3 jours.

```
tunelab/
├── api/   ← back Express + Prisma + SQLite (ressources albums / tracks)
└── web/   ← front React (Vite)
```

## Branches par étape

L'application grandit au fil des jours. Une branche par état :

| Branche | Contenu |
|---|---|
| `j1/start` | Point de départ de l'atelier J1 (le front est à brancher sur l'API). |
| `j1/solution` | Corrigé de l'atelier J1 (front ↔ back connectés, CORS réglé). |

> Les consignes pas à pas de chaque atelier sont fournies dans **Notion**.

## Démarrer en local

**Back** (terminal 1) :
```bash
cd api
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev          # http://localhost:4000
```

**Front** (terminal 2) :
```bash
cd web
npm install
npm run dev          # http://localhost:5173
```
