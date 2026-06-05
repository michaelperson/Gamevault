# Etape 4 - Recherche en temps reel

Duree estimee : 30 minutes

## Objectif

Le champ de recherche doit filtrer les jeux en temps reel, en tenant
compte du filtre de plateforme deja actif.

## A faire

1. Ajouter un `addEventListener('input', ...)` sur `#search`
2. Mettre a jour `currentSearch` et appeler `applyFilters()`
3. Dans `applyFilters()`, ajouter le filtre par titre apres le filtre plateforme :

```js
if (currentSearch) {
    const q = currentSearch.toLowerCase();
    filtered = filtered.filter(g => g.title.toLowerCase().includes(q));
}
```

## Criteres de reussite

- [ ] Taper "dark" affiche uniquement "Dark Souls III"
- [ ] La recherche est insensible a la casse
- [ ] La recherche respecte le filtre plateforme actif
- [ ] Vider le champ reaffiche tous les jeux (selon le filtre plateforme)
- [ ] Si aucun resultat : message "Aucun jeu trouve."

## Fichiers de correction

`correction/app.js` (seul fichier modifie par rapport a l etape 3)
