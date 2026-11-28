# Gestion de factures — Projet 43

Application complète écrite en français, inspirée du dépôt [invoiceninja/invoiceninja](https://github.com/invoiceninja/invoiceninja) mais avec un code original.

## Démarrage

```powershell
cd "C:\Users\hp Zbook 15 G5\Documents\99projet\43-facturation"
node server.js
```

Ouvre `http://localhost:6043`. Les données sont créées automatiquement dans `data/items.json` avec 5 exemples.

## Structure

```text
43-facturation/
├── README.md
├── start.ps1 / status.ps1
├── server.js
├── src/
│   ├── app.js
│   ├── config/db.js
│   ├── models/Item.js
│   ├── controllers/itemController.js
│   ├── routes/itemRoutes.js
│   ├── middleware/errorMiddleware.js
│   └── utils/seed.js
├── public/ (index.html, style.css, app.js)
└── docs/ (GUIDE, FICHES, RECONSTRUCTION, EXAMEN, CORRIGE, ORAL)
```

## API

| Méthode | URL | Action |
|---|---|---|
| GET | `/api/facturation` | Lister (et `?q=` pour chercher) |
| POST | `/api/facturation` | Créer |
| PUT | `/api/facturation/:id` | Modifier |
| DELETE | `/api/facturation/:id` | Supprimer |
| GET | `/api/sante` | Vérification |

## Documentation

Commence par `docs/FICHES.md`, puis `docs/GUIDE.md`. Passe `docs/EXAMEN.md` (noté /40) avant d'ouvrir `docs/CORRIGE.md`.
