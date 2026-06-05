# Etape 5 - Favoris avec localStorage

Duree estimee : 45 minutes

## Objectif

Permettre a l utilisateur de marquer des jeux comme favoris. La liste
des favoris doit persister apres un rafraichissement de la page.

## A faire

1. Lire les favoris depuis localStorage au chargement :
   ```js
   let favorites = JSON.parse(localStorage.getItem('gamevault-favorites') || '[]');
   ```

2. Implementer `toggleFavorite(id)` :
   - Ajoute ou retire l id du tableau `favorites`
   - Sauvegarde dans localStorage
   - Rappelle `applyFilters()` pour mettre a jour l affichage

3. Lors de la creation d une carte, verifier si le jeu est favori :
   - Classe `active` sur le bouton si favori
   - Texte du bouton : "Retirer des favoris" / "Ajouter aux favoris"

4. Ajouter un bouton "Mes favoris" dans le header :
   - Toggle la variable `showFavsOnly`
   - Filtre pour n afficher que les jeux favoris

## Criteres de reussite

- [ ] Les favoris persistent apres F5
- [ ] Le bouton favori change de style et de texte selon l etat
- [ ] Le filtre "Mes favoris" fonctionne avec la recherche et les filtres
- [ ] Retirer un favori depuis la vue "Mes favoris" met a jour l affichage

## Fichiers de correction

`correction/index.html` (bouton ajout dans le header), `correction/style.css`,
`correction/app.js`
