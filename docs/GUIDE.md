# Guide ligne par ligne — Projet 43 : Facturation (C# / .NET 8)

## 1. Objectif pédagogique
Construire une petite API REST complète en **C# / .NET 8** : santé du service, lecture,
ajout et suppression d'éléments. Les données sont stockées dans `data/items.json`.
Le projet utilise le SDK .NET 8. `dotnet run` compile et lance le serveur.

## 2. Arborescence
```
43-facturation/
├─ Program.cs          ← code principal, commenté ligne par ligne
├─ start.ps1           ← vérifie le runtime puis lance le serveur
├─ status.ps1          ← teste les deux routes HTTP
├─ data/items.json     ← données (créées au premier lancement)
└─ docs/               ← les 6 fiches pédagogiques
```

## 3. Lecture du code dans l'ordre
1. **Ligne 1 à 5** — en-tête : on explique le rôle du projet et ses dépendances.
2. **Déclaration des données** — une classe/enregistrement représente un élément.
   Chaque champ est commenté : identifiant, titre, date, montant selon le cas.
3. **Chargement** — si le fichier JSON n'existe pas, on crée un jeu de démonstration.
   Cela rend le projet exécutable dès le premier lancement, sans base à installer.
4. **Sauvegarde** — on réécrit tout le fichier avec une indentation lisible.
5. **Route `/api/sante`** — renvoie `{ success: true, projet, langue }`.
   C'est le test de démarrage le plus simple.
6. **Route `/api/items`** — `GET` retourne la liste et le compteur `count` ;
   `POST` ajoute un élément et lui attribue l'identifiant suivant.
7. **Route `/api/items/{id}`** — `DELETE` retire l'élément demandé.
8. **CORS** — les en-têtes `Access-Control-Allow-*` autorisent un front séparé.
9. **Écoute** — le serveur se lie à `127.0.0.1:6043` et affiche l'URL.

## 4. Lancement
```powershell
.\start.ps1
.\status.ps1
```

## 5. Requêtes de contrôle
```powershell
Invoke-RestMethod 'http://127.0.0.1:6043/api/sante'
Invoke-RestMethod 'http://127.0.0.1:6043/api/items'
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:6043/api/items' -ContentType 'application/json' -Body '{"titre":"Essai"}'
```

## 6. Ce qu'il faut retenir
- Une API REST est une correspondance entre **verbe HTTP**, **URL** et **fonction**.
- La persistance minimale peut être un fichier JSON : pas de serveur de base requis.
- Un identifiant auto-incrémenté évite les doublons.
- Les en-têtes CORS sont indispensables si un navigateur appelle l'API depuis un autre port.
