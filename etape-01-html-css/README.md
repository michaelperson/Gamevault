# Etape 1 - La vitrine (HTML + CSS)

Duree estimee : 45 minutes

## Objectif

Construire la structure visuelle de l application en HTML et CSS pur,
avec des cartes codees en dur. Aucun JavaScript n est requis a cette etape.

## A faire

1. Creer `index.html` avec :
   - Un `<header>` contenant le titre GameVault et un champ `<input>` de recherche
   - Une barre `<nav>` avec des boutons de filtre : Tous / PC / PlayStation / Nintendo Switch / Xbox
   - Une `<div id="games-grid">` contenant 3 cartes `<article>` statiques

2. Chaque carte doit afficher :
   - Une zone de couverture (cover)
   - Le titre du jeu
   - Le genre et la plateforme
   - La note sur 10
   - Un bouton Ajouter aux favoris

3. Creer `style.css` avec :
   - Une grille responsive (CSS Grid, minmax)
   - Un effet hover sur les cartes (elevation ou changement de couleur)
   - Un header fixe en haut de page

## Criteres de reussite

- [ ] Les 3 cartes s affichent correctement
- [ ] La grille s adapte a la taille de l ecran
- [ ] Les cartes ont un effet hover visible
- [ ] L interface est agreable a regarder

## Fichiers de correction

`correction/index.html` et `correction/style.css`

## Note pedagogique

Le HTML et le CSS produits ici seront reutilises tels quels a l etape 2.
Seule difference : les cartes statiques seront remplacees par du JavaScript dynamique.
