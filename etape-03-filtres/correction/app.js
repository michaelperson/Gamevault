/* ============================================================
   GameVault -- Etape 3 : Filtres par plateforme
   ============================================================ */

let allGames = [];
let currentPlatform = 'tous';

async function loadGames() {
    const response = await fetch('../../data/games.json');
    allGames = await response.json();
    applyFilters();
}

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

function renderGames(games) {
    const grid = document.getElementById('games-grid');
    grid.innerHTML = '';
    if (games.length === 0) {
        grid.innerHTML = '<p class="no-results">Aucun jeu trouve.</p>';
        return;
    }
    games.forEach(game => grid.appendChild(createCard(game)));
}

/**
 * Applique les filtres actifs et met a jour l affichage.
 * Centraliser la logique ici permet d ajouter des filtres sans tout réécrire.
 */
function applyFilters() {
    let filtered = allGames;

    if (currentPlatform !== 'tous') {
        filtered = filtered.filter(g => g.platform === currentPlatform);
    }

    renderGames(filtered);
}

/* Ecouteurs sur les boutons de filtre */
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentPlatform = btn.dataset.platform;
        applyFilters();
    });
});

loadGames();
