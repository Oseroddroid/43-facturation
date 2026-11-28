# Reconstruction à trous — Projet 43 : Gestion de factures

Recopie ce fichier, puis remplace les `______` sans regarder le code.

## Exercice 1 — server.js

```js
import dotenv from 'dotenv';
import { app } from './src/app.js';
import { ______, ______ } from './src/config/db.js';
import { seed } from './src/utils/seed.js';

dotenv.config();
______();
if (______().length === 0) seed();
const PORT = Number(process.env.PORT) || 6043;
app.listen(PORT, () => console.log('Gestion de factures prêt sur ' + PORT));
```

## Exercice 2 — readItems / writeItems

```js
export function readItems() {
  ______();
  return ______(fs.readFileSync(FICHIER, 'utf8'));
}
export function writeItems(items) {
  ______();
  fs.writeFileSync(FICHIER, ______(items, null, 2), 'utf8');
}
```

## Exercice 3 — les routes

```js
itemRoutes.______('/', wrap(controller.lister));
itemRoutes.______('/', wrap(controller.creer));
itemRoutes.______('/:id', wrap(controller.modifier));
itemRoutes.______('/:id', wrap(controller.supprimer));
```

## Exercice 4 — validation

```js
for (const cle of ['titre', 'montant', 'categorie', 'date']) {
  if (!body[cle]) throw new ______('Le champ ' + cle + ' est obligatoire.');
}
```

## Exercice 5 — frontend

```js
const reponse = await ______(API);
const donnees = await ______();
```

Corrigé : `docs/CORRIGE.md`.
