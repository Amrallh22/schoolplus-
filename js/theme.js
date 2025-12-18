export function initTheme() {
    const themeToggle = document.querySelector('.theme-switch__checkbox');
    // جلب الثيم المحفوظ أو البدء بـ dark كافتراضي
    const savedTheme = localStorage.getItem('theme') || 'dark';

    const apply = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
            if (themeToggle) themeToggle.checked = true;
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
            if (themeToggle) themeToggle.checked = false;
        }
        localStorage.setItem('theme', theme);
    };

    // تطبيق الثيم فوراً
    apply(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('change', () => {
            apply(themeToggle.checked ? 'dark' : 'light');
        });
    }
}