// ============================================================
// events.js – логика страницы событий
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    if (typeof eventsData === 'undefined') {
        document.getElementById('eventsGrid').innerHTML = '<div class="no-results">Ошибка: данные о событиях не загружены.</div>';
        return;
    }

    // Элементы
    const grid = document.getElementById('eventsGrid');
    const searchInput = document.getElementById('searchEvent');
    const typeFilter = document.getElementById('typeFilter');
    const statusFilter = document.getElementById('statusFilter');
    const resetBtn = document.getElementById('resetEventFilters');
    const resultCount = document.getElementById('eventResultCount');

    // Обработчики
    searchInput.addEventListener('input', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    statusFilter.addEventListener('change', applyFilters);
    resetBtn.addEventListener('click', resetFilters);

    // Первый рендер
    applyFilters();

    // --- Функции ---

    function applyFilters() {
        const search = searchInput.value.toLowerCase().trim();
        const type = typeFilter.value;
        const status = statusFilter.value;

        let filtered = eventsData.filter(event => {
            const matchSearch = event.name.toLowerCase().includes(search) || event.description.toLowerCase().includes(search);
            const matchType = type === 'all' || event.type === type;
            const matchStatus = status === 'all' || event.status === status;
            return matchSearch && matchType && matchStatus;
        });

        // Сортировка: сначала активные, потом предстоящие, потом завершённые, внутри по дате начала
        const statusOrder = { 'active': 0, 'upcoming': 1, 'ended': 2 };
        filtered.sort((a, b) => {
            const diffStatus = (statusOrder[a.status] || 2) - (statusOrder[b.status] || 2);
            if (diffStatus !== 0) return diffStatus;
            return new Date(a.startDate) - new Date(b.startDate);
        });

        renderEvents(filtered);
        resultCount.textContent = `Найдено: ${filtered.length} событий`;
    }

    function renderEvents(eventsArray) {
        if (!eventsArray.length) {
            grid.innerHTML = '<div class="no-results">😔 События не найдены. Попробуйте изменить фильтры.</div>';
            return;
        }

        grid.innerHTML = eventsArray.map(event => {
            // Форматируем даты
            const start = event.startDate ? new Date(event.startDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : 'TBA';
            const end = event.endDate ? new Date(event.endDate).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : 'TBA';
            const datesStr = start !== 'TBA' ? `${start} – ${end}` : 'Дата уточняется';

            // Статус
            const statusMap = {
                'active': 'Активно',
                'upcoming': 'Скоро',
                'ended': 'Завершено'
            };
            const statusText = statusMap[event.status] || event.status;

            // Тип
            const typeMap = {
                'in-game': '🎮 Внутриигровое',
                'collaboration': '🤝 Коллаборация',
                'esports': '🏆 Киберспорт'
            };
            const typeText = typeMap[event.type] || event.type;

            return `
                <div class="event-card">
                    <span class="event-status ${event.status}">${statusText}</span>
                    <img src="${event.image || 'assets/images/events/placeholder.png'}" alt="${event.name}" class="event-image" loading="lazy" onerror="this.src='assets/images/events/placeholder.png'">
                    <div class="event-type">${typeText}</div>
                    <div class="event-name">${event.name}</div>
                    <div class="event-dates"><strong>📅</strong> ${datesStr}</div>
                    <div class="event-description">${event.description}</div>
                    ${event.details ? `<div class="event-details"><strong>Подробнее:</strong> ${event.details}</div>` : ''}
                </div>
            `;
        }).join('');
    }

    function resetFilters() {
        searchInput.value = '';
        typeFilter.value = 'all';
        statusFilter.value = 'all';
        applyFilters();
    }
});