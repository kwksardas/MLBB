// ===== ЗАГРУЗКА ШАБЛОНОВ (header, footer) =====
document.addEventListener('DOMContentLoaded', function() {
    const headerPlace = document.getElementById('header-placeholder');
    const footerPlace = document.getElementById('footer-placeholder');

    if (headerPlace) {
        fetch('templates/header.html')
            .then(res => res.text())
            .then(html => {
                headerPlace.innerHTML = html;
                // после загрузки шапки инициализируем её скрипты
                if (typeof initHeader === 'function') initHeader();
            })
            .catch(() => {
                // если fetch не работает (локальный файл), показываем заглушку
                headerPlace.innerHTML = '<header>Шапка не загружена</header>';
            });
    }

    if (footerPlace) {
        fetch('templates/footer.html')
            .then(res => res.text())
            .then(html => {
                footerPlace.innerHTML = html;
                if (typeof initFooter === 'function') initFooter();
            })
            .catch(() => {
                footerPlace.innerHTML = '<footer>Подвал не загружен</footer>';
            });
    }
});