document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('itemDetailContent');
    const params = new URLSearchParams(window.location.search);
    const itemId = parseInt(params.get('id'));

    if (!itemId) {
        container.innerHTML = `
            <div class="not-found">
                <h2>❌ Предмет не указан</h2>
                <p>Вернитесь к списку и выберите предмет.</p>
                <a href="items.html" class="btn btn-primary">К списку предметов</a>
            </div>
        `;
        return;
    }

    const item = getItemById(itemId);
    if (!item) {
        container.innerHTML = `
            <div class="not-found">
                <h2>😔 Предмет не найден</h2>
                <p>Возможно, его ещё нет в базе данных.</p>
                <a href="items.html" class="btn btn-primary">К списку предметов</a>
            </div>
        `;
        return;
    }

    renderItemDetail(item);
});

function renderItemDetail(item) {
    const container = document.getElementById('itemDetailContent');
    
    const stats = [];
    if (item.stats.physical_attack) stats.push(`Физ. атака: <strong>+${item.stats.physical_attack}</strong>`);
    if (item.stats.magic_power) stats.push(`Магия: <strong>+${item.stats.magic_power}</strong>`);
    if (item.stats.armor) stats.push(`Броня: <strong>+${item.stats.armor}</strong>`);
    if (item.stats.magic_resist) stats.push(`Маг. защита: <strong>+${item.stats.magic_resist}</strong>`);
    if (item.stats.hp) stats.push(`HP: <strong>+${item.stats.hp}</strong>`);
    if (item.stats.mana) stats.push(`MP: <strong>+${item.stats.mana}</strong>`);
    if (item.stats.cdr) stats.push(`CDR: <strong>+${item.stats.cdr}%</strong>`);
    if (item.stats.lifesteal) stats.push(`Кража жизни: <strong>+${item.stats.lifesteal}%</strong>`);
    if (item.stats.crit_chance) stats.push(`Крит. шанс: <strong>+${item.stats.crit_chance}%</strong>`);
    if (item.stats.crit_damage) stats.push(`Крит. урон: <strong>+${item.stats.crit_damage}%</strong>`);
    if (item.stats.movement_speed) stats.push(`Скорость: <strong>+${item.stats.movement_speed}%</strong>`);
    if (item.stats.heal_power) stats.push(`Сила лечения: <strong>+${item.stats.heal_power}%</strong>`);
    if (item.stats.magic_pen) stats.push(`Маг. проникновение: <strong>+${item.stats.magic_pen}</strong>`);

    const html = `
        <div class="item-profile">
            <div class="item-avatar">
                <img src="${item.image || 'https://via.placeholder.com/160?text=Item'}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/160?text=Item'">
            </div>
            <div class="item-info">
                <h1>${item.name}</h1>
                <div class="item-type-badge">${item.type}</div>
                <div class="item-price-big">💰 ${item.price} золота</div>
                <div class="item-stats-list">
                    ${stats.map(stat => `<div class="item-stat">${stat}</div>`).join('')}
                </div>
                ${item.passive ? `
                    <div class="item-passive-block">
                        <h3>✦ ${item.passive.name}</h3>
                        <p>${item.passive.description}</p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    container.innerHTML = html;
    document.title = `${item.name} — MLBB.Guide`;
}