# Bonus D - Animation d entree

Prerequis : Etape 5 complete

## Objectif

Les cartes doivent apparaitre avec une animation `fadeInUp` en cascade
lors du chargement ou du filtrage.

## A faire

1. Definir en CSS :
   ```css
   @keyframes fadeInUp {
       from { opacity: 0; transform: translateY(20px); }
       to   { opacity: 1; transform: translateY(0);    }
   }
   .game-card.animate { animation: fadeInUp 0.35s ease both; }
   ```

2. Dans `renderGames()`, apres avoir insere chaque carte dans le DOM,
   utiliser `requestAnimationFrame()` pour ajouter la classe `animate`.

3. Ajouter un `animation-delay` progressif sur chaque carte pour creer
   un effet en cascade (50ms par carte par exemple).

## Pourquoi requestAnimationFrame ?

Sans `requestAnimationFrame`, le navigateur peut ajouter la classe avant
que le rendu de l element soit effectif, empechant l animation de se declencher.

## Criteres de reussite

- [ ] Les cartes apparaissent avec un mouvement du bas vers le haut
- [ ] L animation se rejoue a chaque filtrage
- [ ] L effet en cascade est visible (les cartes n apparaissent pas toutes en meme temps)

## Fichiers de correction

`correction/style.css`, `correction/app.js`
