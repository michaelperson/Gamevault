/* ============================================================
   GameVault -- Etape 5 : Favoris avec localStorage
   ============================================================ */

const STORAGE_KEY = 'gamevault-favorites';

let allGames        = [];
let currentPlatform = 'tous';
let currentSearch   = '';
let showFavsOnly    = false;
let favorites       = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

/* --- Gestion des favoris --- */

function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

function isFavorite(id) {
    return favorites.includes(id);
}

function toggleFavorite(id) {
    if (isFavorite(id)) {
        favorites = favorites.filter(f => f !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites();
    applyFilters();
}

/* --- Creation d une carte --- */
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
    games.forEach(game => grid.appendChild(createCard(game)));
}

function applyFilters() {
    let filtered = allGames;

    if (showFavsOnly) {
        filtered = filtered.filter(g => isFavorite(g.id));
    }

    if (currentPlatform !== 'tous') {
        filtered = filtered.filter(g => g.platform === currentPlatform);
    }

    if (currentSearch) {
        const q = currentSearch.toLowerCase();
        filtered = filtered.filter(g => g.title.toLowerCase().includes(q));
    }

    renderGames(filtered);
}

/* --- Chargement initial --- */
async function loadGames() {
    const response = await fetch('../../data/games.json');
    allGames = await response.json();
    applyFilters();
}

/* --- Ecouteurs --- */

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

loadGames();
