# Questions d'oral — Facturation (C# / .NET 8)

1. Pourquoi utiliser un fichier JSON plutôt qu'une base de données ici ?
2. Quelle différence entre `GET` et `POST` ? Donne un exemple de ce projet.
3. Que signifie le code `201` ? Et `404` ?
4. Comment l'identifiant suivant est-il calculé ?
5. À quoi sert l'en-tête `Access-Control-Allow-Origin` ?
6. Que se passe-t-il si `data/items.json` est supprimé ?
7. Comment transformer ce projet en application avec base réelle ?
8. Quel est l'intérêt du script `status.ps1` ?
9. Cite un avantage et un inconvénient de C# / .NET 8 pour une API REST.
10. Explique la différence entre sérialisation et désérialisation.

## Réponses courtes
- JSON : zéro installation, lisible, suffisant pour un projet pédagogique.
- 201 : ressource créée. 404 : ressource introuvable.
- CORS : autorise un navigateur sur un autre domaine/port à appeler l'API.
- Identifiant : maximum courant + 1.
- Sérialisation : objet → JSON ; désérialisation : JSON → objet.
