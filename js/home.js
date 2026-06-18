// ===== ЛОГИКА ГЛАВНОЙ СТРАНИЦЫ =====
document.addEventListener('DOMContentLoaded', function() {
    renderTierList();
    renderNews();
});

// === Рендеринг тир-листа ===
function renderTierList() {
    const grid = document.getElementById('tierGrid');
    if (!grid) return;

    if (!topHeroes || topHeroes.length === 0) {
        grid.innerHTML = '<p style="color:#666;">Данные о героях не загружены</p>';
        return;
    }

    grid.innerHTML = topHeroes.map((hero, index) => {
        const rank = ['S', 'S', 'A', 'A', 'B'][index] || 'B';
        return `
            <div class="tier-card">
                <span class="tier-rank">${rank}</span>
                <img src="${hero.image}" alt="${hero.name}" loading="lazy" onerror="this.src='assets/images/heroes/placeholder.png'">
                <h3>${hero.name}</h3>
                <div class="tier-role">${hero.role}</div>
                <div class="tier-winrate">${hero.winrate}% винрейт</div>
            </div>
        `;
    }).join('');
}

// === Рендеринг новостей ===
function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    // Демо-новости
    const newsItems = [
        { date: '2026-06-12', title: 'Анонс нового героя — Suyou', desc: 'Мастер клинков, способный менять ход битвы.' },
        { date: '2026-06-08', title: 'Старт Golden Month', desc: 'Раздача 10 000 смартфонов и эксклюзивные награды в игре.' },
        { date: '2026-06-05', title: 'Обновление патча 1.8.XX', desc: 'Баланс героев, новые скины и улучшения системы подбора.' }
    ];

    grid.innerHTML = newsItems.map(news => `
        <div class="news-card">
            <div class="news-date">${news.date}</div>
            <h4>${news.title}</h4>
            <p>${news.desc}</p>
            <a href="#" class="news-link">Читать далее →</a>
        </div>
    `).join('');
}