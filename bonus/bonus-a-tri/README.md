# Bonus A - Tri dynamique

Prerequis : Etape 5 complete

## Objectif

Ajouter un element `<select>` permettant de trier les jeux affiches selon
trois criteres : note, annee et titre.

## A faire

1. Ajouter dans le HTML un `<select id="sort-select">` avec les options :
   - `rating-desc` : Note (meilleure en premier)
   - `year-desc` : Annee (plus recent en premier)
   - `title-asc` : Titre (A -> Z)

2. Creer `function sortGames(games)` qui retourne le tableau trie selon
   `currentSort` (variable d etat).

3. Appeler `sortGames()` dans `applyFilters()` avant de passer a `renderGames()`.

4. Ecouter l evenement `change` sur le select pour mettre a jour `currentSort`.

## Criteres de reussite

- [ ] Le tri s applique en temps reel a la selection
- [ ] Le tri se combine avec les filtres et la recherche
- [ ] Le tri ne modifie pas le tableau `allGames` d origine (utiliser `[...games].sort(...)`)

## Fichiers de correction

`correction/index.html`, `correction/style.css`, `correction/app.js`
