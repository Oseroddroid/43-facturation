# Guide ligne par ligne — Projet 43 : Gestion de factures

> Code original écrit pour ce dossier, inspiré du dépôt [invoiceninja/invoiceninja](https://github.com/invoiceninja/invoiceninja).
> Objectif : refermer ce guide et réécrire le projet, puis l'expliquer à l'oral.

## 1. Le flux complet

```text
Navigateur (public/app.js)
   │  fetch("http://localhost:6043/api/facturation")
   ▼
Express (server.js → app.js → itemRoutes.js → itemController.js)
   ▲                                      │
   └──────── données/data/items.json ─────┘
```

## 2. Les fichiers, dans l'ordre à lire

| Fichier | Lignes clés | Explication |
|---|---|---|
| `package.json` | scripts | `dev` = `node --watch server.js` : Node relance le serveur à chaque modification. |
| `.env.example` | `PORT=6043` | Port d'écoute. `dotenv.config()` charge ce fichier dans `process.env`. |
| `server.js` | `ensureData()` puis `if (readItems().length === 0) seed()` | Le fichier JSON est créé au premier lancement, puis rempli avec 5 exemples. |
| `src/config/db.js` | `readItems` / `writeItems` | `fs.readFileSync` + `JSON.parse`, puis `JSON.stringify`. Aucune base à installer. |
| `src/models/Item.js` | `validateItem` | Vérifie que les champs `titre`, `montant`, `categorie`, `date` sont présents. Sinon `ValidationError` (400). |
| `src/controllers/itemController.js` | `lister / creer / modifier / supprimer` | Toute la logique métier. `randomBytes(12)` produit un id de 24 caractères hex. |
| `src/routes/itemRoutes.js` | `itemRoutes.get/post/put/delete` | Relie les URLs HTTP aux fonctions du contrôleur. |
| `src/middleware/errorMiddleware.js` | `res.status(status).json(...)` | Une seule forme de réponse d'erreur pour tout le projet. |
| `src/utils/seed.js` | `donnees` | 5 éléments de démonstration adaptés au thème. |
| `public/index.html` | `<form id="form">` | Les champs du formulaire correspondent exactement à `titre`, `montant`, `categorie`, `date`. |
| `public/app.js` | `charger()` | `fetch` → `json()` → création des lignes du tableau. |
| `public/style.css` | `:root` | Variables CSS : changer `--accent` recolore toute l'interface. |

## 3. Cmd d'exécution

```powershell
cd "C:\Users\hp Zbook 15 G5\Documents\99projet\43-facturation"
node server.js
```

Ouvre ensuite `http://localhost:6043`.

## 4. Ce qu'il faut savoir expliquer

- Pourquoi `express.json()` ? Pour que `req.body` contienne l'objet envoyé par `fetch`.
- Pourquoi un fichier JSON plutôt qu'une base ? Zéro installation, données lisibles dans VS Code.
- Pourquoi `status(201)` à la création ? Convention HTTP : ressource créée.
- Pourquoi `204` à la suppression ? Réponse sans corps.
