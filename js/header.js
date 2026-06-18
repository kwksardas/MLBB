// ===== ЛОГИКА ШАПКИ =====
function initHeader() {
    // Подсветка активного пункта меню
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });

    // Глобальный поиск
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.trim();
                if (query) {
                    window.location.href = `heroes.html?search=${encodeURIComponent(query)}`;
                }
            }
        });
    }

    // Отображение состояния пользователя
    const authLinks = document.getElementById('authLinks');
    if (authLinks) {
        // Проверяем, есть ли функция getCurrentUser в глобальном объекте auth
        if (window.auth && typeof window.auth.getCurrentUser === 'function') {
            const user = window.auth.getCurrentUser();
            if (user) {
                // Пользователь залогинен
                authLinks.innerHTML = `
                    <span class="user-greeting">👋 ${user.username}</span>
                    <a href="#" class="btn btn-outline" id="logoutBtn">Выйти</a>
                `;
                const logoutBtn = document.getElementById('logoutBtn');
                if (logoutBtn) {
                    logoutBtn.addEventListener('click', function(e) {
                        e.preventDefault();
                        if (window.auth && typeof window.auth.logout === 'function') {
                            window.auth.logout();
                        } else {
                            // fallback
                            sessionStorage.removeItem('mlbb_current_user');
                            window.location.href = 'index.html';
                        }
                    });
                }
            }
        }
    }
}

// Вызов после загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    initHeader();
});