# Corrigé — Projet 43 : Gestion de factures

## A. Architecture

**1.** Navigateur → `fetch` → Express (port 6043) → `app.js` → `itemRoutes.js` → `itemController.js` → `data/items.json` → même chemin en sens inverse.

**2.** `dotenv.config()` lit `.env` et place `PORT`, `CORS_ORIGIN` dans `process.env`. `.env.example` est un modèle sans secret : on le copie en `.env` et on peut le committer.

**3.** Le JSON suffit pour un projet pédagogique : aucune installation, fichier lisible dans VS Code, données versionnables si besoin.

**4.** Le middleware traite la requête avant le contrôleur (cors, JSON, erreurs) ; le contrôleur contient la logique métier et répond.

## B. Express et routes

**5.**
```js
itemRoutes.get('/', wrap(controller.lister));
itemRoutes.post('/', wrap(controller.creer));
itemRoutes.put('/:id', wrap(controller.modifier));
itemRoutes.delete('/:id', wrap(controller.supprimer));
```

**6.** `express.json()` parse le corps JSON de la requête et remplit `req.body`. Sans lui, `req.body` serait `undefined` et la validation échouerait.

**7.** `201 Created` indique une ressource créée ; `204 No Content` indique une réponse réussie sans corps (suppression).

**8.** `express.static(path.join(__dirname, '..', 'public'))` sert `index.html` à la racine automatiquement.

## C. Données et validation

**9.**
```js
export function readItems() { ensureData(); return JSON.parse(fs.readFileSync(FICHIER, 'utf8')); }
export function writeItems(items) { ensureData(); fs.writeFileSync(FICHIER, JSON.stringify(items, null, 2), 'utf8'); }
```

**10.** `randomBytes(12)` donne 12 octets, soit 24 caractères en hexadécimal.

**11.** `validateItem` vérifie les champs `titre`, `montant`, `categorie`, `date` et lève `ValidationError` (status 400) si l'un manque.

**12.** On met la requête en minuscules, puis `JSON.stringify(item).toLowerCase().includes(q)` : la recherche porte sur tous les champs.

**13.** `seed.js` écrit 5 éléments de démonstration. `server.js` l'appelle seulement si le fichier JSON est vide, au premier lancement.

## D. Frontend

**14.** Une seule constante évite de répéter l'URL et permet de changer de port en un endroit.

**15.**
```js
await fetch(API, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(objet) });
```

**16.** Chaque bouton porte `data-id="<item._id>"` ; le gestionnaire lit `btn.dataset.id` pour construire l'URL de suppression.

**17.** L'événement `input` se déclenche à chaque frappe : la liste se filtre en direct.

## E. Oral — trame

> « Je pars d'un dossier type : package.json avec express, cors et dotenv ; server.js prépare le JSON et démarre Express ; app.js branche les middlewares et les routes ; le contrôleur applique le CRUD ; le frontend n'est qu'un formulaire et un tableau qui parlent à l'API via fetch. Pour passer au projet suivant, je change le nom, les champs et les données de seed : l'architecture reste identique. »

Mots-clés : Gestion de factures, facturation, port 6043, JSON, CRUD, middleware, seed, 24 hex, 201/204.
