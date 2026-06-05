# Bonus E - Compteur de resultats

Prerequis : Etape 5 complete

## Objectif

Afficher dynamiquement le nombre de jeux trouves sous la barre de filtres.

## A faire

1. Ajouter dans le HTML un element `<p id="results-count"></p>`
   sous la barre de filtres.

2. Implementer `function updateCounter(count)` qui met a jour le texte :
   - 0 jeu : "Aucun jeu trouve."
   - 1 jeu : "1 jeu trouve"
   - N jeux : "N jeux trouves"

3. Appeler `updateCounter()` au debut de `renderGames()`.

## Criteres de reussite

- [ ] Le compteur se met a jour a chaque filtre ou recherche
- [ ] La grammaire est correcte (singulier / pluriel)
- [ ] Le compteur s affiche meme quand il y a 0 resultat

## Fichiers de correction

`correction/index.html`, `correction/style.css`, `correction/app.js`
