// ===== СТРАНИЦА ПРЕДМЕТОВ =====
document.addEventListener('DOMContentLoaded', function() {
    // Заполняем фильтр типов
    populateTypeFilter();
    
    // Обработчики
    document.getElementById('searchItem').addEventListener('input', applyFilters);
    document.getElementById('typeFilter').addEventListener('change', applyFilters);
    document.getElementById('sortFilter').addEventListener('change', applyFilters);
    document.getElementById('resetFilters').addEventListener('click', resetFilters);
    
    // Первый рендер
    applyFilters();
});

function populateTypeFilter() {
    const types = [...new Set(itemsData.map(item => item.type))];
    const select = document.getElementById('typeFilter');
    types.forEach(type => {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = type;
        select.appendChild(option);
    });
}

function applyFilters() {
    const search = document.getElementById('searchItem').value.toLowerCase().trim();
    const type = document.getElementById('typeFilter').value;
    const sort = document.getElementById('sortFilter').value;

    let filtered = itemsData.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(search);
        const matchType = type === 'all' || item.type === type;
        return matchSearch && matchType;
    });

    // Сортировка
    switch (sort) {
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filtered.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
    }

    renderItems(filtered);
    document.getElementById('resultCount').textContent = `Найдено: ${filtered.length} предметов`;
}

function renderItems(itemsArray) {
    const grid = document.getElementById('itemsGrid');
    if (!itemsArray.length) {
        grid.innerHTML = '<div class="no-results">😔 Предметы не найдены. Попробуйте изменить фильтры.</div>';
        return;
    }

    grid.innerHTML = itemsArray.map(item => {
        // Формируем строку со статами
        const stats = [];
        if (item.stats.physical_attack) stats.push(`Физ. атака: +${item.stats.physical_attack}`);
        if (item.stats.magic_power) stats.push(`Магия: +${item.stats.magic_power}`);
        if (item.stats.armor) stats.push(`Броня: +${item.stats.armor}`);
        if (item.stats.magic_resist) stats.push(`Маг. защита: +${item.stats.magic_resist}`);
        if (item.stats.hp) stats.push(`HP: +${item.stats.hp}`);
        if (item.stats.mana) stats.push(`MP: +${item.stats.mana}`);
        if (item.stats.cdr) stats.push(`CDR: +${item.stats.cdr}%`);
        if (item.stats.lifesteal) stats.push(`Кража жизни: +${item.stats.lifesteal}%`);
        if (item.stats.crit_chance) stats.push(`Крит. шанс: +${item.stats.crit_chance}%`);
        if (item.stats.crit_damage) stats.push(`Крит. урон: +${item.stats.crit_damage}%`);
        if (item.stats.movement_speed) stats.push(`Скорость: +${item.stats.movement_speed}%`);
        if (item.stats.heal_power) stats.push(`Сила лечения: +${item.stats.heal_power}%`);
        if (item.stats.magic_pen) stats.push(`Маг. проникновение: +${item.stats.magic_pen}`);

        const statsText = stats.join(' • ');

        return `
            <div class="item-card" data-id="${item.id}">
                <div class="item-image">
                    <img src="${item.image || 'https://via.placeholder.com/80?text=Item'}" alt="${item.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/80?text=Item'">
                </div>
                <h3>${item.name}</h3>
                <div class="item-type">${item.type}</div>
                <div class="item-price">💰 ${item.price} золота</div>
                <div class="item-stats">${statsText}</div>
                ${item.passive ? `<div class="item-passive"><strong>Пассивка:</strong> ${item.passive.name} — ${item.passive.description}</div>` : ''}
                <a href="item-detail.html?id=${item.id}" class="item-link">Подробнее</a>
            </div>
        `;
    }).join('');

    // Обработчик клика на карточку (кроме ссылки)
    document.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.item-link')) {
                const link = this.querySelector('.item-link');
                if (link) window.location.href = link.href;
            }
        });
    });
}

function resetFilters() {
    document.getElementById('searchItem').value = '';
    document.getElementById('typeFilter').value = 'all';
    document.getElementById('sortFilter').value = 'name-asc';
    applyFilters();
}