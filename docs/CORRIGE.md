# Corrigé détaillé — Facturation (C# / .NET 8)

## Exercice 1 — Modèle et persistance (8 pts)
- 2 pts : structure d'élément avec identifiant et titre.
- 2 pts : lecture du fichier JSON au démarrage.
- 2 pts : création d'un jeu de démonstration si le fichier est absent.
- 2 pts : réécriture indentée du fichier après chaque modification.

## Exercice 2 — Route de santé (10 pts)
- 3 pts : enregistrement de la route `/api/sante`.
- 3 pts : réponse JSON avec `success: true`.
- 2 pts : champs `projet` et `langue: "C# / .NET 8"`.
- 2 pts : code HTTP 200 et type MIME correct.

## Exercice 3 — CRUD (12 pts)
- 3 pts : `GET /api/items` avec `count`.
- 4 pts : `POST /api/items` avec lecture du corps et identifiant auto-incrémenté.
- 3 pts : `DELETE /api/items/{id}` avec extraction de l'identifiant dans l'URL.
- 2 pts : sauvegarde après chaque opération.

## Exercice 4 — CORS et erreurs (5 pts)
- 3 pts : en-têtes `Access-Control-*`.
- 2 pts : gestion du corps invalide (400) et de l'identifiant inconnu (404).

## Exercice 5 — Documentation (5 pts)
- 2 pts : arborescence exacte.
- 2 pts : commande de lancement et URL.
- 1 pt : tableau des routes.

## Remarque
Le corrigé complet est le fichier `Program.cs` du projet : chaque étape y est
commentée en français. Compare ta reconstruction ligne par ligne.
