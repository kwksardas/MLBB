// ============================================================
// spells.js – логика страницы боевых заклинаний
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    if (typeof spellsData === 'undefined') {
        document.getElementById('spellsGrid').innerHTML = '<div class="no-results">Ошибка: данные о заклинаниях не загружены.</div>';
        return;
    }

    // Элементы
    const grid = document.getElementById('spellsGrid');
    const searchInput = document.getElementById('searchSpell');
    const typeFilter = document.getElementById('typeSpellFilter');
    const resetBtn = document.getElementById('resetSpellFilters');
    const resultCount = document.getElementById('spellResultCount');

    // Заполняем фильтр типов
    populateTypeFilter();

    // Обработчики
    searchInput.addEventListener('input', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    resetBtn.addEventListener('click', resetFilters);

    // Первый рендер
    applyFilters();

    // --- Функции ---

    function populateTypeFilter() {
        const types = new Set();
        spellsData.forEach(spell => {
            if (spell.type) types.add(spell.type);
        });
        typeFilter.innerHTML = '<option value="all">Все типы</option>';
        types.forEach(type => {
            const opt = document.createElement('option');
            opt.value = type;
            opt.textContent = type;
            typeFilter.appendChild(opt);
        });
    }

    function applyFilters() {
        const search = searchInput.value.toLowerCase().trim();
        const type = typeFilter.value;

        let filtered = spellsData.filter(spell => {
            const matchSearch = spell.name.toLowerCase().includes(search) || 
                               (spell.nameEn && spell.nameEn.toLowerCase().includes(search));
            const matchType = type === 'all' || spell.type === type;
            return matchSearch && matchType;
        });

        // Сортировка по имени
        filtered.sort((a, b) => a.name.localeCompare(b.name));

        renderSpells(filtered);
        resultCount.textContent = `Найдено: ${filtered.length} заклинаний`;
    }

    function renderSpells(spellsArray) {
        if (!spellsArray.length) {
            grid.innerHTML = '<div class="no-results">😔 Заклинания не найдены. Попробуйте изменить фильтры.</div>';
            return;
        }

        grid.innerHTML = spellsArray.map(spell => {
            // Определяем цвет для типа
            const typeColors = {
                'Лес': '#e67e22',
                'Атака': '#e74c3c',
                'Мобильность': '#2ecc71',
                'Защита': '#3498db',
                'Стратегия': '#9b59b6',
                'Контроль': '#f39c12',
                'Поддержка': '#1abc9c',
                'Общее': '#888'
            };
            const typeColor = typeColors[spell.type] || '#888';

            // Иконка: если есть локальная, используем её, иначе fallback с вики
            let iconSrc = spell.icon;
            if (!iconSrc) {
                const key = spell.nameEn ? spell.nameEn.toLowerCase() : '';
                iconSrc = fallbackSpellIcons[key] || 'assets/images/spells/placeholder.png';
            }

            const bestForHtml = spell.bestFor && spell.bestFor.length ? 
                spell.bestFor.map(role => `<span class="badge">${role}</span>`).join('') : '';

            return `
                <div class="spell-card">
                    <div class="spell-header">
                        <img src="${iconSrc}" 
                             alt="${spell.name}" 
                             class="spell-icon"
                             onerror="this.src='assets/images/spells/placeholder.png'">
                        <div class="spell-name-block">
                            <div class="spell-name">${spell.name}</div>
                            <div class="spell-name-en">${spell.nameEn || ''}</div>
                            <span class="spell-type" style="border-color: ${typeColor}; color: ${typeColor};">${spell.type || ''}</span>
                        </div>
                    </div>
                    <div class="spell-meta">
                        <span>🔓 Уровень: <strong>${spell.unlockLevel || '1'}</strong></span>
                        <span>⏱️ Перезарядка: <strong>${spell.cooldown || '?'} сек</strong></span>
                    </div>
                    <div class="spell-description">${spell.description || ''}</div>
                    ${spell.effect ? `<div class="spell-effect"><strong>Эффект:</strong> ${spell.effect}</div>` : ''}
                    ${bestForHtml ? `<div class="spell-best">${bestForHtml}</div>` : ''}
                    ${spell.notes ? `<div class="spell-notes">💡 ${spell.notes}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    function resetFilters() {
        searchInput.value = '';
        typeFilter.value = 'all';
        applyFilters();
    }
});