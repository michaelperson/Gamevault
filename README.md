# GameVault - Exercice Full-Stack

Catalogue interactif de jeux video construit de facon incrementale.
Chaque dossier represente une etape ou un bonus independant.

## Prerequis

- Un editeur de code (VS Code recommande)
- L extension Live Server (VS Code)
- Aucune installation npm requise

> Ouvrez toujours les fichiers via Live Server, jamais en double-cliquant
> sur index.html. Sans serveur local, fetch() est bloque par le navigateur (CORS).

## Structure du depot

```
gamevault/
|-- data/
|   |-- games.json          <- Base de donnees des jeux (commune a tout le projet)
|-- etape-01-html-css/
|   |-- README.md
|   |-- correction/
|-- etape-02-fetch/
|   |-- README.md
|   |-- correction/
|-- etape-03-filtres/
|   |-- README.md
|   |-- correction/
|-- etape-04-recherche/
|   |-- README.md
|   |-- correction/
|-- etape-05-favoris/
|   |-- README.md
|   |-- correction/
|-- bonus/
|   |-- bonus-a-tri/
|   |-- bonus-b-modal/
|   |-- bonus-c-dark-mode/
|   |-- bonus-d-animations/
|   |-- bonus-e-compteur/
```

## Parcours recommande

Travaillez les etapes dans l ordre. Chaque correction est un point de depart valide pour l etape suivante.

Les bonus sont independants : ils s appliquent tous sur la base de l etape 5 complete.

## Chemin vers les donnees

Depuis un dossier `correction/`, le chemin relatif vers le JSON est :

```
../../data/games.json
```

## Technologies

- HTML5
- CSS3 (Grid, Custom Properties, Flexbox)
- JavaScript ES6+ (fetch, async/await, localStorage)
- Aucune dependance externe
