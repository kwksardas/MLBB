// ============================================================
// emblems.js – логика страницы эмблем
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    if (typeof emblemsData === 'undefined') {
        document.getElementById('emblemsGrid').innerHTML = '<div class="no-results">Ошибка: данные об эмблемах не загружены.</div>';
        return;
    }

    const grid = document.getElementById('emblemsGrid');
    const searchInput = document.getElementById('searchEmblem');
    const resetBtn = document.getElementById('resetEmblemFilters');
    const resultCount = document.getElementById('emblemResultCount');

    searchInput.addEventListener('input', applyFilters);
    resetBtn.addEventListener('click', resetFilters);

    applyFilters();

    function applyFilters() {
        const search = searchInput.value.toLowerCase().trim();

        let filtered = emblemsData.filter(emblem => {
            return emblem.name.toLowerCase().includes(search) ||
                   (emblem.nameEn && emblem.nameEn.toLowerCase().includes(search));
        });

        renderEmblems(filtered);
        resultCount.textContent = `Найдено: ${filtered.length} эмблем`;
    }

    function renderEmblems(emblemsArray) {
        if (!emblemsArray.length) {
            grid.innerHTML = '<div class="no-results">😔 Эмблемы не найдены. Попробуйте изменить фильтры.</div>';
            return;
        }

        grid.innerHTML = emblemsArray.map(emblem => {
            const statsHtml = emblem.stats ? emblem.stats.map(s => `<span class="stat">${s}</span>`).join('') : '';

            // Отображаем таланты 1-го уровня (базовые)
            const talents = emblem.talents?.level1 || [];
            const talentsHtml = talents.slice(0, 4).map(t => `
                <div class="talent">
                    <div class="talent-name">${t.name}</div>
                    <div class="talent-desc">${t.description}</div>
                </div>
            `).join('');

            return `
                <div class="emblem-card">
                    <div class="emblem-header">
                        <img src="${emblem.icon || 'assets/images/emblems/placeholder.png'}" 
                             alt="${emblem.name}" 
                             class="emblem-icon"
                             onerror="this.src='assets/images/emblems/placeholder.png'">
                        <div class="emblem-name-block">
                            <div class="emblem-name">${emblem.name}</div>
                            <div class="emblem-name-en">${emblem.nameEn || ''}</div>
                        </div>
                    </div>
                    ${statsHtml ? `<div class="emblem-stats">${statsHtml}</div>` : ''}
                    ${talentsHtml ? `
                        <div class="talents-section">
                            <h4>Базовые таланты</h4>
                            ${talentsHtml}
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }

    function resetFilters() {
        searchInput.value = '';
        applyFilters();
    }
});