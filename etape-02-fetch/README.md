# Etape 2 - Les donnees prennent vie (fetch + async/await)

Duree estimee : 1 heure

## Objectif

Supprimer les cartes HTML statiques et les remplacer par un affichage
dynamique pilote par JavaScript. Les donnees proviennent d un fichier JSON
charge via `fetch()`.

## Contexte pedagogique

`fetch('../../data/games.json')` et `fetch('https://api.example.com/games')`
sont syntaxiquement identiques. Vous posez ici les bases de la consommation d API REST.

## A faire

1. Vider le contenu de `<div id="games-grid">` dans le HTML

2. Creer `app.js` avec :
   - `async function loadGames()` : charge le JSON via `fetch()`, retourne le tableau
   - `function createCard(game)` : cree et retourne un element `<article>` pour un jeu
   - `function renderGames(games)` : vide la grille et insere toutes les cartes

3. Appeler `loadGames()` au chargement de la page

## Points cles

- `fetch()` retourne une Promise : il faut `await` deux fois (fetch puis `.json()`)
- Utiliser `innerHTML` ou `createElement` + `appendChild` pour inserer les cartes
- Toujours verifier la console pour les erreurs reseau

## Criteres de reussite

- [ ] Les 15 jeux s affichent au chargement sans erreur console
- [ ] Aucune carte n est codee en dur dans le HTML
- [ ] Si aucun jeu n est trouve, un message s affiche

## Fichiers de correction

`correction/index.html`, `correction/style.css`, `correction/app.js`

## Rappel

Lancer le projet via Live Server, pas en ouvrant directement index.html.
