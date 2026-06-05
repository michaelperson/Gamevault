# GameVault - Version finale

Version complete incluant les 5 etapes et les 5 bonus.

## Fonctionnalites

- Chargement des 15 jeux via fetch() depuis le fichier JSON local
- Filtres par plateforme (Tous / PC / PlayStation / Nintendo Switch / Xbox)
- Recherche en temps reel par titre
- Favoris avec persistance (localStorage)
- Tri dynamique : note, annee, titre
- Modal de detail au clic sur une carte
- Mode sombre avec persistance (localStorage)
- Animation d entree en cascade des cartes
- Compteur de resultats dynamique

## Lancement

Ouvrir `index.html` via **Live Server** (VS Code).
Ne pas ouvrir directement dans le navigateur : fetch() sera bloque par CORS.

## Structure

```
version-finale/
|-- index.html
|-- style.css
|-- app.js
```

Les donnees sont chargees depuis `../data/games.json` (un niveau au-dessus).
