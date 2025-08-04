/**
 * Theme Manager for 2048 Game
 * Handles multiple color schemes and theme switching
 */

class ThemeManager {
    constructor() {
        this.currentTheme = 'default';
        this.themes = this.defineThemes();
        this.initialize();
    }

    /**
     * Define all available themes
     */
    defineThemes() {
        return {
            default: {
                name: 'Classic',
                description: 'Original 2048 colors',
                colors: {
                    background: '#faf8ef',
                    text: '#776e65',
                    gameBoard: '#bbada0',
                    gridCell: 'rgba(238, 228, 218, 0.35)',
                    scoreBox: '#bbada0',
                    button: '#8f7a66',
                    buttonHover: '#9f8a76',
                    tiles: {
                        2: { bg: '#eee4da', color: '#776e65' },
                        4: { bg: '#ede0c8', color: '#776e65' },
                        8: { bg: '#f2b179', color: '#f9f6f2' },
                        16: { bg: '#f59563', color: '#f9f6f2' },
                        32: { bg: '#f67c5f', color: '#f9f6f2' },
                        64: { bg: '#f65e3b', color: '#f9f6f2' },
                        128: { bg: '#edcf72', color: '#f9f6f2' },
                        256: { bg: '#edcc61', color: '#f9f6f2' },
                        512: { bg: '#edc850', color: '#f9f6f2' },
                        1024: { bg: '#edc53f', color: '#f9f6f2' },
                        2048: { bg: '#edc22e', color: '#f9f6f2' },
                        super: { bg: '#3c3a32', color: '#f9f6f2' }
                    }
                }
            },
            dark: {
                name: 'Dark Mode',
                description: 'Easy on the eyes',
                colors: {
                    background: '#1a1a1a',
                    text: '#e0e0e0',
                    gameBoard: '#2d2d2d',
                    gridCell: 'rgba(60, 60, 60, 0.5)',
                    scoreBox: '#2d2d2d',
                    button: '#4a4a4a',
                    buttonHover: '#5a5a5a',
                    tiles: {
                        2: { bg: '#3c3c3c', color: '#e0e0e0' },
                        4: { bg: '#4a4a4a', color: '#e0e0e0' },
                        8: { bg: '#6a4a6a', color: '#ffffff' },
                        16: { bg: '#4a6a4a', color: '#ffffff' },
                        32: { bg: '#6a6a4a', color: '#ffffff' },
                        64: { bg: '#6a4a4a', color: '#ffffff' },
                        128: { bg: '#4a4a6a', color: '#ffffff' },
                        256: { bg: '#6a6a6a', color: '#ffffff' },
                        512: { bg: '#8a4a4a', color: '#ffffff' },
                        1024: { bg: '#4a8a4a', color: '#ffffff' },
                        2048: { bg: '#8a8a4a', color: '#ffffff' },
                        super: { bg: '#ffffff', color: '#1a1a1a' }
                    }
                }
            },
            neon: {
                name: 'Neon Glow',
                description: 'Cyberpunk vibes',
                colors: {
                    background: '#0a0a0a',
                    text: '#00ffff',
                    gameBoard: '#1a1a2e',
                    gridCell: 'rgba(0, 255, 255, 0.1)',
                    scoreBox: '#16213e',
                    button: '#0f3460',
                    buttonHover: '#1a4a80',
                    tiles: {
                        2: { bg: '#ff00ff', color: '#000000' },
                        4: { bg: '#00ffff', color: '#000000' },
                        8: { bg: '#ffff00', color: '#000000' },
                        16: { bg: '#ff0080', color: '#ffffff' },
                        32: { bg: '#8000ff', color: '#ffffff' },
                        64: { bg: '#00ff80', color: '#000000' },
                        128: { bg: '#ff8000', color: '#000000' },
                        256: { bg: '#0080ff', color: '#ffffff' },
                        512: { bg: '#80ff00', color: '#000000' },
                        1024: { bg: '#ff0040', color: '#ffffff' },
                        2048: { bg: '#40ff00', color: '#000000' },
                        super: { bg: '#ffffff', color: '#000000' }
                    }
                }
            },
            retro: {
                name: 'Retro Gaming',
                description: '8-bit nostalgia',
                colors: {
                    background: '#2d1b69',
                    text: '#ffffff',
                    gameBoard: '#1a0d4a',
                    gridCell: 'rgba(255, 255, 255, 0.1)',
                    scoreBox: '#1a0d4a',
                    button: '#8b0000',
                    buttonHover: '#a00000',
                    tiles: {
                        2: { bg: '#ff6b35', color: '#ffffff' },
                        4: { bg: '#f7931e', color: '#ffffff' },
                        8: { bg: '#ffd23f', color: '#000000' },
                        16: { bg: '#06ffa5', color: '#000000' },
                        32: { bg: '#118ab2', color: '#ffffff' },
                        64: { bg: '#073b4c', color: '#ffffff' },
                        128: { bg: '#ef476f', color: '#ffffff' },
                        256: { bg: '#ffd166', color: '#000000' },
                        512: { bg: '#06d6a0', color: '#000000' },
                        1024: { bg: '#118ab2', color: '#ffffff' },
                        2048: { bg: '#073b4c', color: '#ffffff' },
                        super: { bg: '#ffffff', color: '#000000' }
                    }
                }
            },
            nature: {
                name: 'Nature',
                description: 'Earth tones and greens',
                colors: {
                    background: '#f4f1e8',
                    text: '#5d4e37',
                    gameBoard: '#8b7355',
                    gridCell: 'rgba(139, 115, 85, 0.3)',
                    scoreBox: '#8b7355',
                    button: '#6b5b47',
                    buttonHover: '#7b6b57',
                    tiles: {
                        2: { bg: '#deb887', color: '#5d4e37' },
                        4: { bg: '#d2b48c', color: '#5d4e37' },
                        8: { bg: '#bc9a6a', color: '#ffffff' },
                        16: { bg: '#a0522d', color: '#ffffff' },
                        32: { bg: '#8b4513', color: '#ffffff' },
                        64: { bg: '#654321', color: '#ffffff' },
                        128: { bg: '#9acd32', color: '#000000' },
                        256: { bg: '#7cfc00', color: '#000000' },
                        512: { bg: '#32cd32', color: '#ffffff' },
                        1024: { bg: '#228b22', color: '#ffffff' },
                        2048: { bg: '#006400', color: '#ffffff' },
                        super: { bg: '#2f4f2f', color: '#ffffff' }
                    }
                }
            },
            ocean: {
                name: 'Ocean Depths',
                description: 'Cool blues and teals',
                colors: {
                    background: '#e6f3ff',
                    text: '#1e3a5f',
                    gameBoard: '#4682b4',
                    gridCell: 'rgba(70, 130, 180, 0.3)',
                    scoreBox: '#4682b4',
                    button: '#2e5984',
                    buttonHover: '#3e6994',
                    tiles: {
                        2: { bg: '#b0e0e6', color: '#1e3a5f' },
                        4: { bg: '#87ceeb', color: '#1e3a5f' },
                        8: { bg: '#4682b4', color: '#ffffff' },
                        16: { bg: '#1e90ff', color: '#ffffff' },
                        32: { bg: '#0080ff', color: '#ffffff' },
                        64: { bg: '#0066cc', color: '#ffffff' },
                        128: { bg: '#20b2aa', color: '#ffffff' },
                        256: { bg: '#008b8b', color: '#ffffff' },
                        512: { bg: '#006666', color: '#ffffff' },
                        1024: { bg: '#004d4d', color: '#ffffff' },
                        2048: { bg: '#003333', color: '#ffffff' },
                        super: { bg: '#001a1a', color: '#ffffff' }
                    }
                }
            }
        };
    }

    /**
     * Initialize theme system
     */
    initialize() {
        this.loadTheme();
        this.createThemeSelector();
        this.applyTheme(this.currentTheme);
    }

    /**
     * Create theme selector UI
     */
    createThemeSelector() {
        const container = document.querySelector('.container');
        if (!container) return;

        // Create theme selector container
        const themeContainer = document.createElement('div');
        themeContainer.className = 'theme-selector-container';
        themeContainer.innerHTML = `
            <div class="theme-selector">
                <label for="theme-select">Theme:</label>
                <select id="theme-select" class="theme-select">
                    ${Object.entries(this.themes).map(([key, theme]) => 
                        `<option value="${key}" ${key === this.currentTheme ? 'selected' : ''}>${theme.name}</option>`
                    ).join('')}
                </select>
            </div>
            <div class="effects-controls">
                <button id="toggle-audio" class="effect-btn">🔊 Audio</button>
                <button id="toggle-particles" class="effect-btn">✨ Effects</button>
            </div>
        `;

        // Insert after game explanation
        const gameExplanation = document.querySelector('.game-explanation');
        if (gameExplanation) {
            gameExplanation.parentNode.insertBefore(themeContainer, gameExplanation.nextSibling);
        } else {
            container.appendChild(themeContainer);
        }

        // Add event listeners
        document.getElementById('theme-select').addEventListener('change', (e) => {
            this.setTheme(e.target.value);
        });

        document.getElementById('toggle-audio').addEventListener('click', () => {
            const enabled = window.audioManager?.toggleAudio();
            this.updateEffectButton('toggle-audio', enabled, '🔊', '🔇', 'Audio');
        });

        document.getElementById('toggle-particles').addEventListener('click', () => {
            const enabled = window.particleSystem?.toggle();
            this.updateEffectButton('toggle-particles', enabled, '✨', '💫', 'Effects');
        });

        // Initialize button states
        setTimeout(() => {
            const audioEnabled = window.audioManager?.getSettings().enabled;
            const particlesEnabled = window.particleSystem?.enabled;
            
            this.updateEffectButton('toggle-audio', audioEnabled, '🔊', '🔇', 'Audio');
            this.updateEffectButton('toggle-particles', particlesEnabled, '✨', '💫', 'Effects');
        }, 100);
    }

    /**
     * Update effect button appearance
     */
    updateEffectButton(buttonId, enabled, enabledIcon, disabledIcon, label) {
        const button = document.getElementById(buttonId);
        if (button) {
            button.textContent = `${enabled ? enabledIcon : disabledIcon} ${label}`;
            button.classList.toggle('disabled', !enabled);
        }
    }

    /**
     * Apply theme to the game
     */
    applyTheme(themeName) {
        const theme = this.themes[themeName];
        if (!theme) return;

        const colors = theme.colors;
        
        // Create CSS custom properties
        const root = document.documentElement;
        
        // Set main colors
        root.style.setProperty('--bg-color', colors.background);
        root.style.setProperty('--text-color', colors.text);
        root.style.setProperty('--game-board-color', colors.gameBoard);
        root.style.setProperty('--grid-cell-color', colors.gridCell);
        root.style.setProperty('--score-box-color', colors.scoreBox);
        root.style.setProperty('--button-color', colors.button);
        root.style.setProperty('--button-hover-color', colors.buttonHover);

        // Set tile colors
        Object.entries(colors.tiles).forEach(([value, tileColors]) => {
            root.style.setProperty(`--tile-${value}-bg`, tileColors.bg);
            root.style.setProperty(`--tile-${value}-color`, tileColors.color);
        });

        // Apply theme class to body
        document.body.className = `theme-${themeName}`;
        
        // Update particle system theme
        if (window.particleSystem) {
            window.particleSystem.currentTheme = themeName;
        }

        this.currentTheme = themeName;
        this.saveTheme();
    }

    /**
     * Set theme and apply it
     */
    setTheme(themeName) {
        if (this.themes[themeName]) {
            this.applyTheme(themeName);
        }
    }

    /**
     * Get current theme
     */
    getCurrentTheme() {
        return this.currentTheme;
    }

    /**
     * Get all available themes
     */
    getThemes() {
        return Object.entries(this.themes).map(([key, theme]) => ({
            key,
            name: theme.name,
            description: theme.description
        }));
    }

    /**
     * Save current theme to localStorage
     */
    saveTheme() {
        try {
            localStorage.setItem('2048-theme', this.currentTheme);
        } catch (e) {
            console.warn('Could not save theme:', e);
        }
    }

    /**
     * Load theme from localStorage
     */
    loadTheme() {
        try {
            const savedTheme = localStorage.getItem('2048-theme');
            if (savedTheme && this.themes[savedTheme]) {
                this.currentTheme = savedTheme;
            }
        } catch (e) {
            console.warn('Could not load theme:', e);
        }
    }

    /**
     * Get theme-specific tile colors for particles
     */
    getTileColors(tileValue) {
        const theme = this.themes[this.currentTheme];
        if (!theme) return ['#eee4da', '#ede0c8'];

        const tileKey = tileValue > 2048 ? 'super' : tileValue.toString();
        const tileColor = theme.colors.tiles[tileKey];
        
        if (tileColor) {
            return [tileColor.bg, tileColor.color];
        }
        
        return [theme.colors.tiles[2].bg, theme.colors.tiles[2].color];
    }
}

// Create global theme manager instance
window.themeManager = new ThemeManager();
