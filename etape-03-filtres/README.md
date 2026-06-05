# Etape 3 - Filtres par plateforme

Duree estimee : 45 minutes

## Objectif

Rendre les boutons de filtre fonctionnels. Cliquer sur un bouton ne doit
afficher que les jeux de la plateforme correspondante.

## A faire

1. Ajouter un `addEventListener('click')` sur chaque bouton `.filter-btn`

2. Au clic :
   - Retirer la classe `active` du bouton precedemment actif
   - Ajouter la classe `active` au bouton clique
   - Mettre a jour la variable `currentPlatform`
   - Appeler `applyFilters()`

3. Creer `function applyFilters()` qui :
   - Filtre `allGames` selon `currentPlatform`
   - Appelle `renderGames(filtered)`

## Architecture recommandee

Centraliser la logique de filtrage dans une seule fonction `applyFilters()`.
Cela facilitera l ajout de la recherche a l etape suivante.

```js
let currentPlatform = 'tous';

function applyFilters() {
    let filtered = allGames;
    if (currentPlatform !== 'tous') {
        filtered = filtered.filter(g => g.platform === currentPlatform);
    }
    renderGames(filtered);
}
```

## Criteres de reussite

- [ ] Cliquer sur "PC" n affiche que les jeux PC
- [ ] Cliquer sur "Tous" reaffiche les 15 jeux
- [ ] Le bouton actif est visuellement distinct (classe `active`)
- [ ] La structure est prete pour combiner filtres et recherche

## Fichiers de correction

`correction/app.js` (index.html et style.css sont identiques a l etape 2)
