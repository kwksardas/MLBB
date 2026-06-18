// ============================================================
// heroes.js – логика страницы героев (использует heroesData)
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    // Состояния
    let currentPage = 1;
    const perPage = 12;
    let currentView = localStorage.getItem('heroesView') || 'grid';
    let activeRole = 'all';

    // DOM-элементы
    const container = document.getElementById('heroesContainer');
    const searchInput = document.getElementById('searchHero');
    const diffFilter = document.getElementById('difficultyFilter');
    const sortFilter = document.getElementById('sortFilter');
    const resultCount = document.getElementById('resultCount');
    const pagination = document.getElementById('pagination');
    const quickFilters = document.querySelectorAll('.quick-filter');
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    const resetBtn = document.getElementById('resetFilters');

    // Проверка, что heroesData определён
    if (typeof heroesData === 'undefined') {
        console.error('❌ heroesData не загружен! Проверьте подключение js/data/heroes.js');
        container.innerHTML = '<div class="no-results">Ошибка: данные о героях не загружены.</div>';
        return;
    }

    // ===== Мини-тир-лист (топ-5 по винрейту) =====
    function renderTierMini() {
        const grid = document.getElementById('tierMiniGrid');
        if (!grid) return;
        // Сортируем героев по винрейту (только те, у кого winrate > 0)
        const top = heroesData
            .filter(h => h.winrate && h.winrate > 0)
            .sort((a, b) => (b.winrate || 0) - (a.winrate || 0))
            .slice(0, 5);
        if (!top.length) {
            grid.innerHTML = '<p style="color:#666; grid-column:1/-1;">Нет данных о винрейте</p>';
            return;
        }
        grid.innerHTML = top.map(h => `
            <div class="tier-mini-card" onclick="window.location.href='hero-detail.html?id=${h.id}'">
                <img src="${h.image}" alt="${h.name}" loading="lazy" onerror="this.src='assets/images/heroes/placeholder.png'">
                <div class="tier-name">${h.name}</div>
                <div class="tier-role">${h.role}</div>
                <div class="tier-winrate">${h.winrate}%</div>
            </div>
        `).join('');
    }

    // ===== Установка вида (сетка/список) =====
    function setView(view) {
        currentView = view;
        localStorage.setItem('heroesView', view);
        container.className = 'heroes-grid' + (view === 'list' ? ' list-view' : '');
        gridBtn.classList.toggle('active', view === 'grid');
        listBtn.classList.toggle('active', view === 'list');
        applyFiltersAndRender();
    }

    // ===== Фильтрация и рендеринг =====
    function applyFiltersAndRender() {
        const search = searchInput.value.toLowerCase().trim();
        const diff = diffFilter.value;
        const sort = sortFilter.value;

        // Фильтруем
        let filtered = heroesData.filter(hero => {
            const matchSearch = hero.name.toLowerCase().includes(search) || hero.role.toLowerCase().includes(search);
            const matchRole = activeRole === 'all' || hero.role === activeRole;
            const matchDiff = diff === 'all' || hero.difficulty === parseInt(diff);
            return matchSearch && matchRole && matchDiff;
        });

        // Сортировка
        switch (sort) {
            case 'name-asc':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filtered.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'winrate-desc':
                filtered.sort((a, b) => (b.winrate || 0) - (a.winrate || 0));
                break;
            case 'winrate-asc':
                filtered.sort((a, b) => (a.winrate || 0) - (b.winrate || 0));
                break;
            case 'price-desc':
                filtered.sort((a, b) => (b.price_bp || 0) - (a.price_bp || 0));
                break;
            case 'price-asc':
                filtered.sort((a, b) => (a.price_bp || 0) - (b.price_bp || 0));
                break;
            default:
                break;
        }

        // Пагинация
        const total = filtered.length;
        const totalPages = Math.ceil(total / perPage);
        if (currentPage > totalPages) currentPage = totalPages || 1;
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;
        const pageItems = filtered.slice(start, end);

        renderHeroes(pageItems);
        updateResultCount(total);
        renderPagination(totalPages);
    }

    // ===== Рендеринг карточек героев =====
    function renderHeroes(heroesArray) {
        if (!heroesArray.length) {
            container.innerHTML = `<div class="no-results">😔 Герои не найдены. Попробуйте изменить фильтры.</div>`;
            return;
        }

        container.innerHTML = heroesArray.map(hero => {
            const priceDisplay = hero.price_bp ? `${hero.price_bp} BP` : '';
            const winrateDisplay = hero.winrate ? `${hero.winrate}%` : '—';
            return `
                <div class="hero-card" data-id="${hero.id}">
                    <img src="${hero.image}" alt="${hero.name}" loading="lazy" onerror="this.src='assets/images/heroes/placeholder.png'">
                    <div class="hero-info">
                        <h3>${hero.name}</h3>
                        <span class="hero-role">${hero.role}</span>
                        <div class="hero-difficulty">Сложность: ${'★'.repeat(hero.difficulty || 1)}</div>
                        <div class="hero-winrate">${winrateDisplay} винрейт</div>
                        <div class="hero-price">${priceDisplay}</div>
                    </div>
                    <a href="hero-detail.html?id=${hero.id}" class="hero-link">Подробнее</a>
                </div>
            `;
        }).join('');

        // Обработчик клика на карточку (кроме ссылки)
        container.querySelectorAll('.hero-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (!e.target.closest('.hero-link')) {
                    const link = this.querySelector('.hero-link');
                    if (link) window.location.href = link.href;
                }
            });
        });
    }

    // ===== Обновление счётчика =====
    function updateResultCount(count) {
        resultCount.textContent = `Найдено: ${count} героев`;
    }

    // ===== Пагинация =====
    function renderPagination(totalPages) {
        if (totalPages <= 1) {
            pagination.innerHTML = '';
            return;
        }
        let html = '';
        html += `<button class="${currentPage === 1 ? 'disabled' : ''}" data-page="prev">‹</button>`;
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        html += `<button class="${currentPage === totalPages ? 'disabled' : ''}" data-page="next">›</button>`;
        pagination.innerHTML = html;

        pagination.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function() {
                if (this.classList.contains('disabled')) return;
                const page = this.dataset.page;
                if (page === 'prev') { if (currentPage > 1) currentPage--; }
                else if (page === 'next') { if (currentPage < totalPages) currentPage++; }
                else currentPage = parseInt(page);
                applyFiltersAndRender();
                window.scrollTo({ top: document.querySelector('.catalog-header').offsetTop - 100, behavior: 'smooth' });
            });
        });
    }

    // ===== Сброс фильтров =====
    function resetFilters() {
        searchInput.value = '';
        diffFilter.value = 'all';
        sortFilter.value = 'name-asc';
        activeRole = 'all';
        quickFilters.forEach(b => b.classList.remove('active'));
        document.querySelector('.quick-filter[data-role="all"]').classList.add('active');
        currentPage = 1;
        applyFiltersAndRender();
    }

    // ===== Инициализация =====
    function init() {
        renderTierMini();
        setView(currentView);

        // Обработчики событий
        searchInput.addEventListener('input', function() { currentPage = 1; applyFiltersAndRender(); });
        diffFilter.addEventListener('change', function() { currentPage = 1; applyFiltersAndRender(); });
        sortFilter.addEventListener('change', function() { currentPage = 1; applyFiltersAndRender(); });
        resetBtn.addEventListener('click', resetFilters);
        gridBtn.addEventListener('click', function() { setView('grid'); });
        listBtn.addEventListener('click', function() { setView('list'); });

        quickFilters.forEach(btn => {
            btn.addEventListener('click', function() {
                quickFilters.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                activeRole = this.dataset.role;
                currentPage = 1;
                applyFiltersAndRender();
            });
        });

        // Первоначальный рендер
        applyFiltersAndRender();
    }

    // Запускаем
    init();
});