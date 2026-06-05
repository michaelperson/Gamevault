# Bonus C - Mode sombre

Prerequis : Etape 5 complete

## Objectif

Ajouter un bouton de bascule entre theme clair et theme sombre.
Le choix de l utilisateur doit persister via localStorage.

## A faire

1. Ajouter les variables CSS du theme sombre dans une regle `body.dark-mode { }`.

2. Ajouter un bouton `<button id="btn-dark">Mode sombre</button>` dans le header.

3. Implementer `applyDarkMode(isDark)` :
   - Ajoute / retire la classe `dark-mode` sur `document.body`
   - Met a jour le texte du bouton
   - Sauvegarde le choix dans localStorage

4. Au chargement, lire la preference depuis localStorage et l appliquer.

## Criteres de reussite

- [ ] Le mode sombre bascule correctement au clic
- [ ] Le texte du bouton change selon l etat (Mode sombre / Mode clair)
- [ ] La preference persiste apres F5
- [ ] Toutes les zones de l interface respectent le theme

## Fichiers de correction

`correction/index.html`, `correction/style.css`, `correction/app.js`
