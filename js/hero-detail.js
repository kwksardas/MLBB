// ============================================================
// hero-detail.js – страница деталей героя
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('heroDetailContent');
    const params = new URLSearchParams(window.location.search);
    const heroId = parseInt(params.get('id'));

    if (!heroId) {
        container.innerHTML = `
            <div class="not-found">
                <h2>❌ Герой не указан</h2>
                <p>Вернитесь к списку и выберите героя.</p>
                <a href="heroes.html" class="btn btn-primary">К списку героев</a>
            </div>
        `;
        return;
    }

    // Проверяем, что heroesData загружен
    if (typeof heroesData === 'undefined') {
        container.innerHTML = `<div class="not-found"><h2>Ошибка</h2><p>Данные о героях не загружены.</p></div>`;
        return;
    }

    const hero = heroesData.find(h => h.id === heroId);
    if (!hero) {
        container.innerHTML = `
            <div class="not-found">
                <h2>😔 Герой не найден</h2>
                <p>Возможно, его ещё нет в базе данных.</p>
                <a href="heroes.html" class="btn btn-primary">К списку героев</a>
            </div>
        `;
        return;
    }

    renderHeroDetail(hero);
});

function renderHeroDetail(hero) {
    const container = document.getElementById('heroDetailContent');

    // Подготовка данных
    const skills = hero.skills && hero.skills.length ? hero.skills : [];
    const items = hero.recommended_items && hero.recommended_items.length ? hero.recommended_items : ['Не указаны'];
    const spell = hero.battle_spell || 'Не указано';
    const emblem = hero.emblem || 'Не указана';
    const skillOrder = hero.skill_order || '';
    const strongAgainst = hero.strong_against || [];
    const weakAgainst = hero.weak_against || [];
    const tier = hero.tier || '';
    const lore = hero.lore || 'Информация о лоре героя будет добавлена позже.';

    // Формируем HTML
    const html = `
        <div class="hero-profile">
            <div class="hero-avatar">
                <img src="${hero.image}" alt="${hero.name}" onerror="this.src='assets/images/heroes/placeholder.png'">
                ${tier ? `<div class="hero-tier">Тир: ${tier}</div>` : ''}
            </div>
            <div class="hero-info-main">
                <h1>${hero.name}</h1>
                <div class="hero-role-badge">${hero.role}</div>
                <div style="margin-bottom: 8px; color: #aaa;">
                    Специализация: ${hero.specialty || 'Не указана'} • 
                    Сложность: ${'★'.repeat(hero.difficulty || 1)}
                </div>
                <div class="hero-stats-grid">
                    <div class="hero-stat-item">
                        <span class="stat-label">Цена (BP)</span>
                        <span class="stat-value">${hero.price_bp ? hero.price_bp.toLocaleString() : '—'}</span>
                    </div>
                    <div class="hero-stat-item">
                        <span class="stat-label">Цена (алмазы)</span>
                        <span class="stat-value">${hero.price_diamonds || '—'}</span>
                    </div>
                    <div class="hero-stat-item">
                        <span class="stat-label">Винрейт</span>
                        <span class="stat-value">${hero.winrate ? hero.winrate + '%' : '—'}</span>
                    </div>
                </div>
                ${skillOrder ? `<div class="skill-order"><strong>Порядок прокачки:</strong> ${skillOrder}</div>` : ''}
            </div>
        </div>

        <div class="hero-lore">
            <h3>📖 Лор</h3>
            <p>${lore}</p>
        </div>

        <!-- Навыки -->
        <div class="skills-section">
            <h2>⚔️ Навыки</h2>
            <div class="skills-grid">
                ${skills.length ? skills.map(skill => `
                    <div class="skill-card ${skill.type || ''}">
                        <div class="skill-type">${skill.type ? skill.type.charAt(0).toUpperCase() + skill.type.slice(1) : ''}</div>
                        <div class="skill-name">${skill.name}</div>
                        <div class="skill-desc">${skill.description}</div>
                    </div>
                `).join('') : `
                    <div class="skill-card" style="grid-column:1/-1; text-align:center; color:#888;">
                        Информация о навыках временно отсутствует.
                    </div>
                `}
            </div>
        </div>

        <!-- Рекомендации -->
        <div class="recommendations">
            <div class="recommend-card">
                <h4>🛡️ Рекомендуемые предметы</h4>
                <ul>
                    ${items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="recommend-card">
                <h4>⚡ Боевое заклинание</h4>
                <ul><li>${spell}</li></ul>
            </div>
            <div class="recommend-card">
                <h4>🏅 Эмблема</h4>
                <ul><li>${emblem}</li></ul>
            </div>
        </div>

        <!-- Контр-пики -->
        ${strongAgainst.length || weakAgainst.length ? `
            <div class="counters-section">
                ${strongAgainst.length ? `
                    <div class="counters-block strong">
                        <h4>✅ Силён против</h4>
                        <div class="counter-tags">${strongAgainst.map(h => `<span class="tag">${h}</span>`).join('')}</div>
                    </div>
                ` : ''}
                ${weakAgainst.length ? `
                    <div class="counters-block weak">
                        <h4>❌ Слаб против</h4>
                        <div class="counter-tags">${weakAgainst.map(h => `<span class="tag">${h}</span>`).join('')}</div>
                    </div>
                ` : ''}
            </div>
        ` : ''}
    `;

    container.innerHTML = html;
    document.title = `${hero.name} — MLBB.Guide`;
}