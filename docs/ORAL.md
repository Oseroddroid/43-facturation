# Script oral — Projet 43 : Gestion de factures (5 à 7 minutes)

## 1. Introduction (30 s)
« Je vous présente le projet 43, Gestion de factures. Il s'inspire de invoiceninja/invoiceninja, mais j'ai écrit le code moi-même avec une architecture simple : Express, un fichier JSON et un frontend en JavaScript natif. »

## 2. Architecture (1 min 30)
« Tout part de `server.js` : il charge les variables d'environnement avec dotenv, vérifie que `data/items.json` existe, le remplit avec 5 exemples si c'est le premier lancement, puis il écoute sur le port 6043. `app.js` ajoute cors, `express.json()`, les fichiers statiques de `public`, la route de santé `/api/sante` et le routeur `/api/facturation`. »

## 3. Le CRUD (2 min)
« Le routeur envoie GET vers `lister`, POST vers `creer`, PUT vers `modifier` et DELETE vers `supprimer`. `lister` lit le JSON, filtre avec `?q=` et trie. `creer` valide les champs `titre`, `montant`, `categorie`, `date`, génère un identifiant de 24 caractères avec `randomBytes(12)` et renvoie 201. `modifier` cherche l'index par `_id`, renvoie 404 si absent. `supprimer` retire l'élément et renvoie 204. Les erreurs passent toutes par `errorMiddleware`. »

## 4. Le stockage (1 min)
« `db.js` contient seulement `ensureData`, `readItems` et `writeItems`. `ensureData` crée le dossier `data` et le fichier vide. `readItems` fait `JSON.parse` ; `writeItems` fait `JSON.stringify`. Pas de MongoDB : zéro installation et données visibles dans l'éditeur. »

## 5. Le frontend (1 min)
« `public/app.js` garde l'URL de l'API dans une constante `API`. `charger()` fait un fetch, transforme la réponse en JSON et construit le tableau. Le formulaire envoie un POST avec `Content-Type: application/json`. La recherche écoute l'événement `input` pour filtrer en direct. »

## 6. Conclusion (30 s)
« Ce projet est reproductible : pour le suivant, je change le nom, les champs du modèle et les données de seed, mais la structure reste la même. C'est pour ça que j'ai pu enchaîner les 50 projets de la série. »
