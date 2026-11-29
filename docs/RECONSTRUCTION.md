# Reconstruction pas à pas — Facturation (C# / .NET 8)

L'objectif est de réécrire le projet **sans copier le fichier source**, uniquement
à partir de cette fiche. Travaille dans un dossier vide.

## Étape 1 — Le squelette
Crée les dossiers `data` et `docs`, puis un fichier `Program.cs` vide.

## Étape 2 — Le modèle de données
Écris la structure d'un élément avec : identifiant entier, titre texte,
et les champs propres au projet (identifiant, client, montant, date).

## Étape 3 — La persistance
Écris deux fonctions : une qui lit `data/items.json`, une qui l'écrit.
Prévois le cas où le fichier n'existe pas encore.

## Étape 4 — Le serveur
Ouvre un serveur HTTP sur `127.0.0.1:6043`. Affiche l'URL dans la console.

## Étape 5 — Les routes
Ajoute `/api/sante`, puis `GET /api/items`, `POST /api/items` et
`DELETE /api/items/{id}`, dans cet ordre.

## Étape 6 — Les en-têtes
Ajoute `Access-Control-Allow-Origin: *` et le type MIME `application/json`.

## Étape 7 — Les scripts
Écris `start.ps1` (vérification du runtime + lancement) et `status.ps1` (test HTTP).

## Étape 8 — Vérification
Lance `.\start.ps1` puis `.\status.ps1`. Tu dois voir le nom du projet,
la langue et un compteur d'éléments.

## Barème rapide
Modèle 4 pts · persistance 6 pts · routes 12 pts · CORS 4 pts · scripts 4 pts · docs 10 pts = **40 pts**.
