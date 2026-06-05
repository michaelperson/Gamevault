/* ============================================================
   GameVault -- Bonus D : Animation d entree des cartes
   Chaque carte apparait avec un fadeInUp decale (staggered).
   ============================================================ */

const STORAGE_KEY = 'gamevault-favorites';

let allGames        = [];
let currentPlatform = 'tous';
let currentSearch   = '';
let showFavsOnly    = false;
let favorites       = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

function saveFavorites() { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); }
function isFavorite(id)  { return favorites.includes(id); }

function toggleFavorite(id) {
    favorites = isFavorite(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    saveFavorites();
    applyFilters();
}

function createCard(game, index) {
    const fav     = isFavorite(game.id);
    const article = document.createElement('article');
    article.classList.add('game-card');

    /* Delai progressif pour un effet "cascade" */
    article.style.animationDelay = `${index * 50}ms`;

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
    if (games.length === 0) { grid.innerHTML = '<p class="no-results">Aucun jeu trouve.</p>'; return; }

    games.forEach((game, i) => {
        const card = createCard(game, i);
        grid.appendChild(card);
        /* requestAnimationFrame garantit que le navigateur a rendu l element
           avant d ajouter la classe, declenchant ainsi l animation. */
        requestAnimationFrame(() => card.classList.add('animate'));
    });
}

function applyFilters() {
    let f = allGames;
    if (showFavsOnly)              f = f.filter(g => isFavorite(g.id));
    if (currentPlatform !== 'tous') f = f.filter(g => g.platform === currentPlatform);
    if (currentSearch)              f = f.filter(g => g.title.toLowerCase().includes(currentSearch.toLowerCase()));
    renderGames(f);
}

async function loadGames() {
    allGames = await (await fetch('../../../data/games.json')).json();
    applyFilters();
}

document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    currentPlatform = btn.dataset.platform;
    applyFilters();
}));
document.getElementById('search').addEventListener('input', e => { currentSearch = e.target.value.trim(); applyFilters(); });
document.getElementById('btn-favoris').addEventListener('click', () => {
    showFavsOnly = !showFavsOnly;
    document.getElementById('btn-favoris').classList.toggle('active', showFavsOnly);
    applyFilters();
});

loadGames();
