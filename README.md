# 43 — Facturation

Projet pédagogique n°43 réalisé en **C# / .NET 8**.

## Démarrage
```powershell
.\start.ps1
.\status.ps1
```

Si le runtime est absent, `start.ps1` affiche la commande d'installation.
Le projet utilise le SDK .NET 8. `dotnet run` compile et lance le serveur.

## Routes
| Méthode | URL | Rôle |
| --- | --- | --- |
| GET | `/api/sante` | État du service |
| GET | `/api/items` | Liste des éléments |
| POST | `/api/items` | Ajout d'un élément |
| DELETE | `/api/items/{id}` | Suppression |

## Documentation
- `docs/GUIDE.md` — guide ligne par ligne
- `docs/FICHES.md` — fiches de révision
- `docs/RECONSTRUCTION.md` — reconstruction pas à pas
- `docs/EXAMEN.md` — examen noté /40
- `docs/CORRIGE.md` — corrigé détaillé
- `docs/ORAL.md` — questions d'oral

Code original commenté en français. Aucune copie d'un dépôt externe.
