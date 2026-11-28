# Examen — Projet 43 : Gestion de factures

> À faire sans ouvrir le code. Barème : **40 points**. Objectif : 35/40.
> Temps conseillé : 25 minutes. Corrigé dans `docs/CORRIGE.md`.

## A. Architecture (8 pts)

1. (2 pts) Dessine le trajet d'une requête `GET /api/facturation` du navigateur jusqu'au fichier JSON.
2. (2 pts) À quoi sert `dotenv.config()` et pourquoi `.env.example` ne contient-il pas de secret ?
3. (2 pts) Pourquoi les données sont-elles dans `data/items.json` et non dans MongoDB ?
4. (2 pts) Quelle est la différence entre un middleware et un contrôleur ?

## B. Express et routes (8 pts)

5. (2 pts) Écris les 4 lignes de `itemRoutes.js` (méthode + chemin + contrôleur).
6. (2 pts) Que fait `express.json()` ? Que se passerait-il sans lui ?
7. (2 pts) Pourquoi la création renvoie-t-elle 201 et la suppression 204 ?
8. (2 pts) Comment le serveur sert-il `public/index.html` sans route explicite ?

## C. Données et validation (10 pts)

9. (2 pts) Écris `readItems()` et `writeItems()`.
10. (2 pts) Comment est généré un identifiant de 24 caractères hexadécimaux ?
11. (2 pts) Que vérifie `validateItem()` et quelle erreur est levée ?
12. (2 pts) Comment la recherche `?q=...` filtre-t-elle les éléments ?
13. (2 pts) À quoi sert `seed.js` et quand est-il appelé ?

## D. Frontend (8 pts)

14. (2 pts) Pourquoi regrouper toutes les requêtes dans une constante `API` ?
15. (2 pts) Écris l'appel `fetch` de création avec `Content-Type: application/json`.
16. (2 pts) Comment les boutons « Supprimer » sont-ils reliés à leur élément ?
17. (2 pts) Que fait `recherche.addEventListener('input', charger)` ?

## E. Oral (6 pts)

18. (6 pts) Explique en 2 minutes pourquoi cette architecture est facile à reproduire d'un projet à l'autre.

**Total : /40**
