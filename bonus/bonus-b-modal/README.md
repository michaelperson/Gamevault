# Bonus B - Modal de detail

Prerequis : Etape 5 complete

## Objectif

Un clic sur une carte ouvre une modale affichant la description complete
du jeu, sa note en grand et ses informations detaillees.

## A faire

1. Ajouter dans le HTML une `<div class="modal-overlay hidden" id="modal">` avec
   la structure interne de la modale (titre, couverture, meta, note, description,
   bouton de fermeture).

2. Implementer `openModal(game)` et `closeModal()`.

3. Fermeture sur :
   - Clic sur le bouton X
   - Clic en dehors de la modale (sur l overlay)
   - Touche Echap

4. Ajouter un `addEventListener('click')` sur chaque carte en evitant
   que le clic sur le bouton favori ouvre la modale (`e.stopPropagation()`).

## Criteres de reussite

- [ ] La modale s ouvre au clic sur une carte
- [ ] La modale affiche la description complete et la note en grand
- [ ] Les trois methodes de fermeture fonctionnent
- [ ] Cliquer sur le bouton favori n ouvre pas la modale

## Fichiers de correction

`correction/index.html`, `correction/style.css`, `correction/app.js`
