;(() => {
    const root = document.documentElement;
    const storageKey = 'abhishek-portfolio-theme';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let selectedTheme = null;

    try {
        const savedTheme = localStorage.getItem(storageKey);
        if (savedTheme === 'light' || savedTheme === 'dark') {
            selectedTheme = savedTheme;
        }
    } catch {
        // The toggle also works when browser storage is unavailable.
    }

    function applyTheme() {
        const isDark = selectedTheme
            ? selectedTheme === 'dark'
            : systemTheme.matches;

        root.dataset.theme = isDark ? 'dark' : 'light';
        return isDark;
    }

    function addThemeToggle() {
        const navbar = document.querySelector('.nav-container');
        if (!navbar || navbar.querySelector('.theme-toggle')) return;

        const controls = document.createElement('div');
        controls.className = 'header-actions';

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.setAttribute('aria-label', 'Dark mode');

        const icon = document.createElement('span');
        icon.setAttribute('aria-hidden', 'true');
        button.appendChild(icon);

        function updateToggle() {
            const isDark = applyTheme();
            icon.textContent = isDark ? '☀' : '☾';
            button.setAttribute('aria-pressed', String(isDark));
            button.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
        }

        button.addEventListener('click', () => {
            selectedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            updateToggle();

            try {
                localStorage.setItem(storageKey, selectedTheme);
            } catch {
                // Keep the choice for the current page.
            }
        });

        controls.appendChild(button);

        const menuButton = navbar.querySelector('.menu-btn');
        if (menuButton) controls.appendChild(menuButton);

        navbar.appendChild(controls);

        if (typeof systemTheme.addEventListener === 'function') {
            systemTheme.addEventListener('change', updateToggle);
        } else if (typeof systemTheme.addListener === 'function') {
            systemTheme.addListener(updateToggle);
        }

        updateToggle();
    }

    applyTheme();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addThemeToggle, { once: true });
    } else {
        addThemeToggle();
    }
})();