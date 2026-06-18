// ============================================================
// auth.js – регистрация, вход, выход (имитация через localStorage)
// ============================================================

// Константы
const STORAGE_KEY = 'mlbb_users';
const SESSION_KEY = 'mlbb_current_user';

// Получение списка пользователей
function getUsers() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// Сохранение пользователей
function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

// Получение текущего пользователя
function getCurrentUser() {
    const data = sessionStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
}

// Установка текущего пользователя
function setCurrentUser(user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

// Удаление сессии
function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = 'index.html';
}

// Проверка авторизации (для защиты страниц, если нужно)
function requireAuth() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Проверка роли администратора
function isAdmin() {
    const user = getCurrentUser();
    return user && user.isAdmin === true;
}

// Обработчик регистрации
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('registerUsername').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const password = document.getElementById('registerPassword').value;
            const confirm = document.getElementById('registerConfirmPassword').value;
            const errorEl = document.getElementById('registerError');

            // Валидация
            errorEl.style.display = 'none';
            if (password !== confirm) {
                errorEl.textContent = 'Пароли не совпадают.';
                errorEl.style.display = 'block';
                return;
            }
            if (password.length < 6) {
                errorEl.textContent = 'Пароль должен содержать минимум 6 символов.';
                errorEl.style.display = 'block';
                return;
            }
            if (!email.includes('@')) {
                errorEl.textContent = 'Введите корректный email.';
                errorEl.style.display = 'block';
                return;
            }
            if (username.length < 3) {
                errorEl.textContent = 'Имя пользователя должно быть не менее 3 символов.';
                errorEl.style.display = 'block';
                return;
            }

            const users = getUsers();
            // Проверка на существование
            if (users.find(u => u.username === username || u.email === email)) {
                errorEl.textContent = 'Пользователь с таким именем или email уже существует.';
                errorEl.style.display = 'block';
                return;
            }

            // Создание пользователя
            const newUser = {
                id: Date.now(),
                username,
                email,
                password: btoa(password), // простая "шифровка" (для демо)
                isAdmin: false,
                createdAt: new Date().toISOString()
            };
            users.push(newUser);
            saveUsers(users);
            // Автоматический вход после регистрации
            setCurrentUser({ id: newUser.id, username: newUser.username, email: newUser.email, isAdmin: false });
            window.location.href = 'index.html';
        });
    }

    // Обработчик входа
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const login = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            const errorEl = document.getElementById('loginError');

            errorEl.style.display = 'none';

            const users = getUsers();
            const user = users.find(u => 
                (u.username === login || u.email === login) && u.password === btoa(password)
            );
            if (!user) {
                errorEl.textContent = 'Неверное имя пользователя/email или пароль.';
                errorEl.style.display = 'block';
                return;
            }
            setCurrentUser({ id: user.id, username: user.username, email: user.email, isAdmin: user.isAdmin });
            window.location.href = 'index.html';
        });
    }
});

// Экспорт функций для использования в других скриптах
window.auth = {
    getCurrentUser,
    logout,
    requireAuth,
    isAdmin
};