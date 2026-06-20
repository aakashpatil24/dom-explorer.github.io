/**
 * Theme Manager Module
 * Handles dark/light theme switching
 * 
 * DOM Methods Used:
 * - getAttribute()
 * - setAttribute()
 * - classList.toggle()
 * - classList.add()
 * - classList.remove()
 * - dataset
 * - querySelector()
 */

class ThemeManager {
    constructor() {
        this.themeBtn = document.getElementById('themeBtn');
        this.html = document.documentElement;
        this.navbar = document.querySelector('.navbar');
        this.storageKey = 'theme-preference';

        // Initialize theme
        this.initTheme();
        this.attachEventListeners();
    }

    /**
     * Initialize theme from localStorage or system preference
     */
    initTheme() {
        let theme = this.getStoredTheme();

        if (!theme) {
            // Check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            theme = prefersDark ? 'dark' : 'light';
        }

        this.setTheme(theme);
    }

    /**
     * Get theme from localStorage
     */
    getStoredTheme() {
        return localStorage.getItem(this.storageKey);
    }

    /**
     * Get current theme
     * Method to demonstrate getAttribute vs property
     */
    getCurrentTheme() {
        // Using getAttribute() - returns the attribute value
        const themeAttribute = this.html.getAttribute('data-theme');
        
        // Using dataset property - cleaner way to access data attributes
        const themeDataset = this.html.dataset.theme;

        console.log(`getAttribute('data-theme'): ${themeAttribute}`);
        console.log(`dataset.theme: ${themeDataset}`);

        return themeDataset;
    }

    /**
     * Set theme to the specified value
     */
    setTheme(theme) {
        if (!['light', 'dark'].includes(theme)) {
            console.error('Invalid theme. Must be "light" or "dark"');
            return;
        }

        // Using setAttribute to set data attribute
        this.html.setAttribute('data-theme', theme);
        
        // Update navbar data attribute
        this.navbar.setAttribute('data-theme', theme);

        // Update theme button icon
        this.updateThemeIcon(theme);

        // Save to localStorage
        localStorage.setItem(this.storageKey, theme);

        // Dispatch custom event for other parts of the app
        window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme } }));
    }

    /**
     * Toggle between light and dark themes
     */
    toggleTheme() {
        const currentTheme = this.html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    /**
     * Update theme button icon
     */
    updateThemeIcon(theme) {
        const icon = theme === 'light' ? '🌙' : '☀️';
        this.themeBtn.querySelector('.theme-icon').textContent = icon;
    }

    /**
     * Attach event listeners
     */
    attachEventListeners() {
        this.themeBtn.addEventListener('click', () => this.toggleTheme());

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            const newTheme = e.matches ? 'dark' : 'light';
            this.setTheme(newTheme);
        });
    }
}

// Initialize theme manager
const themeManager = new ThemeManager();