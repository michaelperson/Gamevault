/* ============================================================
   GameVault -- Version finale
   Toutes les fonctionnalites : fetch, filtres, recherche,
   favoris, tri, modal, mode sombre, animations, compteur.
   ============================================================ */

'use strict';

/* ── Constantes ─────────────────────────────────────────── */
const DATA_PATH     = '../data/games.json';
const STORAGE_KEY   = 'gamevault-favorites';
const DARK_MODE_KEY = 'gamevault-dark-mode';

/* ── Etat global de l application ───────────────────────── */
const state = {
    allGames:        [],
    currentPlatform: 'tous',
    currentSearch:   '',
    currentSort:     'rating-desc',
    showFavsOnly:    false,
    favorites:       JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'),
    openModalGame:   null,
};

/* ══════════════════════════════════════════════════════════
   MODULE : FAVORIS
   ════════════════════════════════════════════════════════ */

function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.favorites));
}

function isFavorite(id) {
    return state.favorites.includes(id);
}

function toggleFavorite(id) {
    state.favorites = isFavorite(id)
        ? state.favorites.filter(f => f !== id)
        : [...state.favorites, id];
    saveFavorites();

    /* Mise a jour en place : evite un re-render complet juste pour les favoris */
    document.querySelectorAll(`.btn-favorite[data-id="${id}"]`).forEach(btn => {
        const fav = isFavorite(id);
        btn.classList.toggle('active', fav);
        btn.textContent = fav ? 'Retirer des favoris' : 'Ajouter aux favoris';
    });

    /* Si la vue "Mes favoris" est active, re-filtrer pour retirer les cartes */
    if (state.showFavsOnly) applyFilters();

    /* Mettre a jour le bouton dans la modale si elle est ouverte sur ce jeu */
    if (state.openModalGame && state.openModalGame.id === id) {
        syncModalFavButton();
    }
}

/* ══════════════════════════════════════════════════════════
   MODULE : MODE SOMBRE
   ════════════════════════════════════════════════════════ */

const btnDark = document.getElementById('btn-dark');

function applyDarkMode(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    btnDark.textContent = isDark ? 'Mode clair' : 'Mode sombre';
    localStorage.setItem(DARK_MODE_KEY, String(isDark));
}

/* Restaurer la preference au chargement */
applyDarkMode(localStorage.getItem(DARK_MODE_KEY) === 'true');

btnDark.addEventListener('click', () => {
    applyDarkMode(!document.body.classList.contains('dark-mode'));
});

/* ══════════════════════════════════════════════════════════
   MODULE : MODAL
   ════════════════════════════════════════════════════════ */

const modal        = document.getElementById('modal');
const modalClose   = document.getElementById('modal-close');
const modalFavBtn  = document.getElementById('modal-fav-btn');

function syncModalFavButton() {
    if (!state.openModalGame) return;
    const fav = isFavorite(state.openModalGame.id);
    modalFavBtn.classList.toggle('active', fav);
    modalFavBtn.textContent = fav ? 'Retirer des favoris' : 'Ajouter aux favoris';
}

function openModal(game) {
    state.openModalGame = game;
    document.getElementById('modal-cover').textContent  = game.cover;
    document.getElementById('modal-title').textContent  = game.title;
    document.getElementById('modal-meta').textContent   = `${game.genre} — ${game.platform} — ${game.year}`;
    document.getElementById('modal-rating').textContent = game.rating;
    document.getElementById('modal-description').textContent = game.description;
    syncModalFavButton();
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
    state.openModalGame = null;
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

modalFavBtn.addEventListener('click', () => {
    if (state.openModalGame) toggleFavorite(state.openModalGame.id);
});

/* ══════════════════════════════════════════════════════════
   MODULE : CREATION DE CARTE
   ════════════════════════════════════════════════════════ */

function createCard(game, index) {
    const fav     = isFavorite(game.id);
    const article = document.createElement('article');
    article.classList.add('game-card');
    article.style.animationDelay = `${index * 45}ms`;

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

    /* Clic sur la carte -> modale */
    article.addEventListener('click', e => {
        if (!e.target.classList.contains('btn-favorite')) openModal(game);
    });

    /* Clic sur le bouton favori */
    article.querySelector('.btn-favorite').addEventListener('click', e => {
        e.stopPropagation();
        toggleFavorite(parseInt(e.currentTarget.dataset.id));
    });

    return article;
}

/* ══════════════════════════════════════════════════════════
   MODULE : AFFICHAGE
   ════════════════════════════════════════════════════════ */

function updateCounter(count) {
    const el = document.getElementById('results-count');
    if      (count === 0) el.textContent = 'Aucun jeu trouve.';
    else if (count === 1) el.textContent = '1 jeu trouve';
    else                  el.textContent = `${count} jeux trouves`;
}

function sortGames(games) {
    return [...games].sort((a, b) => {
        switch (state.currentSort) {
            case 'rating-desc': return b.rating - a.rating;
            case 'year-desc':   return b.year - a.year;
            case 'title-asc':   return a.title.localeCompare(b.title, 'fr');
            default:            return 0;
        }
    });
}

function renderGames(games) {
    const grid   = document.getElementById('games-grid');
    const sorted = sortGames(games);

    grid.innerHTML = '';
    updateCounter(sorted.length);

    if (sorted.length === 0) return;

    sorted.forEach((game, i) => {
        const card = createCard(game, i);
        grid.appendChild(card);
        /* requestAnimationFrame assure que l element est dans le DOM
           avant l ajout de la classe, ce qui declenche l animation CSS. */
        requestAnimationFrame(() => card.classList.add('animate'));
    });
}

/* ══════════════════════════════════════════════════════════
   MODULE : FILTRAGE CENTRAL
   ════════════════════════════════════════════════════════ */

function applyFilters() {
    let filtered = state.allGames;

    if (state.showFavsOnly) {
        filtered = filtered.filter(g => isFavorite(g.id));
    }

    if (state.currentPlatform !== 'tous') {
        filtered = filtered.filter(g => g.platform === state.currentPlatform);
    }

    if (state.currentSearch) {
        const q = state.currentSearch.toLowerCase();
        filtered = filtered.filter(g => g.title.toLowerCase().includes(q));
    }

    renderGames(filtered);
}

/* ══════════════════════════════════════════════════════════
   MODULE : CHARGEMENT
   ════════════════════════════════════════════════════════ */

async function loadGames() {
    try {
        const response = await fetch(DATA_PATH);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        state.allGames = await response.json();
        console.log(state.allGames);
        applyFilters();
    } catch (err) {
        document.getElementById('games-grid').innerHTML =
            `<p class="no-results">Erreur de chargement des donnees.<br>
             Verifiez que Live Server est actif et que data/games.json est accessible.</p>`;
        console.error('loadGames:', err);
    }
}

/* ══════════════════════════════════════════════════════════
   ECOUTEURS D EVENEMENTS
   ════════════════════════════════════════════════════════ */

/* Filtres plateforme */
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        state.currentPlatform = btn.dataset.platform;
        applyFilters();
    });
});

/* Recherche */
document.getElementById('search').addEventListener('input', e => {
    state.currentSearch = e.target.value.trim();
    applyFilters();
});

/* Vue "Mes favoris" */
document.getElementById('btn-favoris').addEventListener('click', () => {
    state.showFavsOnly = !state.showFavsOnly;
    document.getElementById('btn-favoris').classList.toggle('active', state.showFavsOnly);
    applyFilters();
});

/* Tri */
document.getElementById('sort-select').addEventListener('change', e => {
    state.currentSort = e.target.value;
    applyFilters();
});



 
/* ── Demarrage ───────────────────────────────────────────── */
loadGames();
