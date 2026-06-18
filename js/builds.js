// ============================================================
// builds.js – страница сборок (использует heroesData и itemsData)
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    // Проверка наличия данных
    if (typeof heroesData === 'undefined') {
        document.getElementById('buildsGrid').innerHTML = '<div class="no-results">Ошибка: данные о героях не загружены.</div>';
        return;
    }

    // Элементы
    const grid = document.getElementById('buildsGrid');
    const searchInput = document.getElementById('searchBuild');
    const roleFilter = document.getElementById('roleBuildFilter');
    const resetBtn = document.getElementById('resetBuildFilters');
    const resultCount = document.getElementById('buildResultCount');

    // Заполняем фильтр ролей
    populateRoleFilter();

    // Обработчики
    searchInput.addEventListener('input', applyFilters);
    roleFilter.addEventListener('change', applyFilters);
    resetBtn.addEventListener('click', resetFilters);

    // Первый рендер
    applyFilters();

    // --- Функции ---

    function populateRoleFilter() {
        const roles = new Set();
        heroesData.forEach(hero => {
            if (hero.role) roles.add(hero.role);
        });
        roleFilter.innerHTML = '<option value="all">Все роли</option>';
        roles.forEach(role => {
            const opt = document.createElement('option');
            opt.value = role;
            opt.textContent = role;
            roleFilter.appendChild(opt);
        });
    }

    function applyFilters() {
        const search = searchInput.value.toLowerCase().trim();
        const role = roleFilter.value;

        // Фильтруем героев, у которых есть recommended_items (не пустой массив и не ['Не указаны'])
        let filtered = heroesData.filter(hero => {
            const hasItems = hero.recommended_items && 
                             hero.recommended_items.length > 0 && 
                             !(hero.recommended_items.length === 1 && hero.recommended_items[0] === 'Не указаны');
            const matchSearch = hero.name.toLowerCase().includes(search) || hero.role.toLowerCase().includes(search);
            const matchRole = role === 'all' || hero.role === role;
            return hasItems && matchSearch && matchRole;
        });

        // Сортировка по имени
        filtered.sort((a, b) => a.name.localeCompare(b.name));

        renderBuilds(filtered);
        resultCount.textContent = `Найдено: ${filtered.length} сборок`;
    }

    function renderBuilds(heroesArray) {
        if (!heroesArray.length) {
            grid.innerHTML = '<div class="no-results">😔 Сборки не найдены. Попробуйте изменить фильтры.</div>';
            return;
        }

        grid.innerHTML = heroesArray.map(hero => {
            // Формируем HTML для предметов
            const itemsHtml = hero.recommended_items.map(itemName => {
                // Ищем предмет в itemsData по названию (точное совпадение)
                const item = itemsData.find(it => it.name.toLowerCase() === itemName.toLowerCase());
                const imgSrc = item ? item.image : 'assets/images/items/placeholder.png';
                const itemId = item ? item.id : '';
                return `
                    <div class="build-item" data-item-id="${itemId}" title="${itemName}">
                        <img src="${imgSrc}" alt="${itemName}" loading="lazy" onerror="this.src='assets/images/items/placeholder.png'">
                        <span class="item-name">${itemName}</span>
                    </div>
                `;
            }).join('');

            const spell = hero.battle_spell || 'Не указано';
            const emblem = hero.emblem || 'Не указана';
            const tier = hero.tier || '';
            const skillOrder = hero.skill_order || '';
            const strong = hero.strong_against || [];
            const weak = hero.weak_against || [];

            return `
                <div class="build-card">
                    <div class="build-hero">
                        <img src="${hero.image}" alt="${hero.name}" loading="lazy" onerror="this.src='assets/images/heroes/placeholder.png'">
                        <div class="build-hero-info">
                            <h3>${hero.name}</h3>
                            <span class="hero-role">${hero.role}</span>
                            <div class="hero-difficulty">Сложность: ${'★'.repeat(hero.difficulty || 1)}</div>
                            ${tier ? `<div class="hero-tier">Тир: ${tier}</div>` : ''}
                        </div>
                    </div>
                    <div class="build-items">
                        <h4>Рекомендуемые предметы</h4>
                        <div class="build-items-list">
                            ${itemsHtml}
                        </div>
                    </div>
                    <div class="build-extras">
                        <span>⚡ <strong>Заклинание:</strong> ${spell}</span>
                        <span>🏅 <strong>Эмблема:</strong> ${emblem}</span>
                    </div>
                    ${skillOrder ? `<div class="build-skill-order"><strong>Порядок прокачки:</strong> ${skillOrder}</div>` : ''}
                    ${strong.length || weak.length ? `
                        <div class="build-counters">
                            ${strong.length ? `
                                <div class="counter-group strong">
                                    <h5>✅ Силён против</h5>
                                    <div class="counter-tags">${strong.map(h => `<span class="tag">${h}</span>`).join('')}</div>
                                </div>
                            ` : ''}
                            ${weak.length ? `
                                <div class="counter-group weak">
                                    <h5>❌ Слаб против</h5>
                                    <div class="counter-tags">${weak.map(h => `<span class="tag">${h}</span>`).join('')}</div>
                                </div>
                            ` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

        // Обработчик клика на предмет (переход на страницу предмета)
        document.querySelectorAll('.build-item[data-item-id]').forEach(el => {
            el.addEventListener('click', function() {
                const itemId = this.dataset.itemId;
                if (itemId) {
                    window.location.href = `item-detail.html?id=${itemId}`;
                }
            });
        });
    }

    function resetFilters() {
        searchInput.value = '';
        roleFilter.value = 'all';
        applyFilters();
    }
});