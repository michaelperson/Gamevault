/* ============================================================
   GameVault -- Etape 2 : Chargement des donnees avec fetch()
   ============================================================ */

let allGames = [];

/**
 * Charge les jeux depuis le fichier JSON local.
 * Le chemin remonte de deux niveaux : correction/ -> etape/ -> gamevault/
 */
async function loadGames() {
    const response = await fetch('../../data/games.json');
    allGames = await response.json();
    renderGames(allGames);
}

/**
 * Cree et retourne l element HTML d une carte.
 * @param {Object} game
 * @returns {HTMLElement}
 */
function createCard(game) {
    const article = document.createElement('article');
    article.classList.add('game-card');
    article.innerHTML = `
        <div class="game-cover">${game.cover}</div>
        <h2 class="game-title">${game.title}</h2>
        <p class="game-genre">${game.genre}</p>
        <p class="game-platform">${game.platform} &bull; ${game.year}</p>
        <p class="game-rating">${game.rating} <span>/ 10</span></p>
        <button class="btn-favorite" data-id="${game.id}">Ajouter aux favoris</button>
    `;
    return article;
}

/**
 * Affiche une liste de jeux dans la grille.
 * @param {Array} games
 */
function renderGames(games) {
    const grid = document.getElementById('games-grid');
    grid.innerHTML = '';

    if (games.length === 0) {
        grid.innerHTML = '<p class="no-results">Aucun jeu trouve.</p>';
        return;
    }

    games.forEach(game => grid.appendChild(createCard(game)));
}

/* Point d entree */
loadGames();
