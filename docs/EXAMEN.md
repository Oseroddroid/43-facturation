# Examen — Facturation (C# / .NET 8) — noté sur 40

Durée conseillée : 45 minutes. Sujet pratique, sans copier le code fourni.

## Exercice 1 (8 pts) — Modèle et persistance
Écris la structure d'un élément et les deux fonctions de lecture/écriture du
fichier `data/items.json`. Prévois le jeu de démonstration au premier lancement.

## Exercice 2 (10 pts) — Route de santé
Crée `GET /api/sante` renvoyant `success`, `projet` et `langue`.
Vérifie avec `Invoke-RestMethod 'http://127.0.0.1:6043/api/sante'`.

## Exercice 3 (12 pts) — CRUD
Crée `GET /api/items`, `POST /api/items` et `DELETE /api/items/{id}`.
Le POST doit calculer l'identifiant suivant automatiquement.

## Exercice 4 (5 pts) — CORS et erreurs
Ajoute les en-têtes CORS et un code `400` si le corps n'est pas du JSON valide.

## Exercice 5 (5 pts) — Documentation
Rédige un `README.md` avec l'arborescence, la commande de lancement et les routes.

## Total : 40 points
