/* ============================================================
   GameVault -- Bonus A : Tri dynamique
   Ajoute un <select> permettant de trier les jeux affiches.
   ============================================================ */

const STORAGE_KEY = 'gamevault-favorites';

let allGames        = [];
let currentPlatform = 'tous';
let currentSearch   = '';
let showFavsOnly    = false;
let currentSort     = 'rating-desc';
let favorites       = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function saveFavorites() { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); }
function isFavorite(id)  { return favorites.includes(id); }

function toggleFavorite(id) {
    favorites = isFavorite(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    saveFavorites();
    applyFilters();
}

function createCard(game) {
    const fav     = isFavorite(game.id);
    const article = document.createElement('article');
    article.classList.add('game-card');
    article.innerHTML = `
        <div class="game-cover">${game.cover}</div>
        <h2 class="game-title">${game.title}</h2>
        <p class="game-genre">${game.genre}</p>
        <p class="game-platform">${game.platform} &bull; ${game.year}</p>
        <p class="game-rating">${game.rating} <span>/ 10</span></p>
        <button class="btn-favorite ${fav ? 'active' : ''}" data-id="${game.id}">
            ${fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>
    `;
    article.querySelector('.btn-favorite').addEventListener('click', e => {
        e.stopPropagation();
        toggleFavorite(parseInt(e.currentTarget.dataset.id));
    });
    return article;
}

function renderGames(games) {
    const grid = document.getElementById('games-grid');
    grid.innerHTML = '';
    if (games.length === 0) {
        grid.innerHTML = '<p class="no-results">Aucun jeu trouve.</p>';
        return;
    }
    games.forEach(g => grid.appendChild(createCard(g)));
}

/**
 * Tri le tableau selon l option selectionnee.
 * @param {Array} games
 * @returns {Array}
 */
function sortGames(games) {
    return [...games].sort((a, b) => {
        if (currentSort === 'rating-desc') return b.rating - a.rating;
        if (currentSort === 'year-desc')   return b.year - a.year;
        if (currentSort === 'title-asc')   return a.title.localeCompare(b.title);
        return 0;
    });
}

function applyFilters() {
    let filtered = allGames;
    if (showFavsOnly)        filtered = filtered.filter(g => isFavorite(g.id));
    if (currentPlatform !== 'tous') filtered = filtered.filter(g => g.platform === currentPlatform);
    if (currentSearch)       filtered = filtered.filter(g => g.title.toLowerCase().includes(currentSearch.toLowerCase()));
    renderGames(sortGames(filtered));
}

async function loadGames() {
    const response = await fetch('../../../data/games.json');
    allGames = await response.json();
    applyFilters();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentPlatform = btn.dataset.platform;
        applyFilters();
    });
});

document.getElementById('search').addEventListener('input', e => {
    currentSearch = e.target.value.trim();
    applyFilters();
});

document.getElementById('btn-favoris').addEventListener('click', () => {
    showFavsOnly = !showFavsOnly;
    document.getElementById('btn-favoris').classList.toggle('active', showFavsOnly);
    applyFilters();
});

document.getElementById('sort-select').addEventListener('change', e => {
    currentSort = e.target.value;
    applyFilters();
});

loadGames();
