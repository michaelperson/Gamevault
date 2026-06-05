/* ============================================================
   GameVault -- Bonus B : Modal de detail
   Un clic sur la carte ouvre une modale avec les infos completes.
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

/* --- Modal --- */
const modal      = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');

function openModal(game) {
    document.getElementById('modal-cover').textContent       = game.cover;
    document.getElementById('modal-title').textContent       = game.title;
    document.getElementById('modal-meta').textContent        = `${game.genre} -- ${game.platform} -- ${game.year}`;
    document.getElementById('modal-rating').textContent      = `${game.rating} / 10`;
    document.getElementById('modal-description').textContent = game.description;
    modal.classList.remove('hidden');
}

function closeModal() { modal.classList.add('hidden'); }

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* --- Carte --- */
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
    /* Clic sur la carte -> modale (mais pas sur le bouton favori) */
    article.addEventListener('click', e => {
        if (!e.target.classList.contains('btn-favorite')) openModal(game);
    });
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

function applyFilters() {
    let filtered = allGames;
    if (showFavsOnly)        filtered = filtered.filter(g => isFavorite(g.id));
    if (currentPlatform !== 'tous') filtered = filtered.filter(g => g.platform === currentPlatform);
    if (currentSearch)       filtered = filtered.filter(g => g.title.toLowerCase().includes(currentSearch.toLowerCase()));
    renderGames(filtered);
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
document.getElementById('search').addEventListener('input', e => { currentSearch = e.target.value.trim(); applyFilters(); });
document.getElementById('btn-favoris').addEventListener('click', () => {
    showFavsOnly = !showFavsOnly;
    document.getElementById('btn-favoris').classList.toggle('active', showFavsOnly);
    applyFilters();
});

loadGames();
