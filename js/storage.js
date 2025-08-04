/**
 * Local Storage Manager for 2048 Game
 * Handles saving and loading game state and best score
 */

class GameStorage {
    constructor() {
        this.bestScoreKey = '2048-best-score';
        this.gameStateKey = '2048-game-state';
    }

    /**
     * Save the best score to local storage
     * @param {number} score - The best score to save
     */
    saveBestScore(score) {
        try {
            localStorage.setItem(this.bestScoreKey, score.toString());
        } catch (e) {
            console.warn('Could not save best score to localStorage:', e);
        }
    }

    /**
     * Load the best score from local storage
     * @returns {number} The best score, or 0 if not found
     */
    loadBestScore() {
        try {
            const score = localStorage.getItem(this.bestScoreKey);
            return score ? parseInt(score, 10) : 0;
        } catch (e) {
            console.warn('Could not load best score from localStorage:', e);
            return 0;
        }
    }

    /**
     * Save the current game state to local storage
     * @param {Object} gameState - The game state object
     */
    saveGameState(gameState) {
        try {
            const stateData = {
                grid: gameState.grid,
                score: gameState.score,
                over: gameState.over,
                won: gameState.won,
                keepPlaying: gameState.keepPlaying,
                timestamp: Date.now()
            };
            localStorage.setItem(this.gameStateKey, JSON.stringify(stateData));
        } catch (e) {
            console.warn('Could not save game state to localStorage:', e);
        }
    }

    /**
     * Load the game state from local storage
     * @returns {Object|null} The game state object, or null if not found/invalid
     */
    loadGameState() {
        try {
            const stateData = localStorage.getItem(this.gameStateKey);
            if (!stateData) return null;

            const parsedState = JSON.parse(stateData);
            
            // Check if the saved state is recent (within 24 hours)
            const maxAge = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
            if (Date.now() - parsedState.timestamp > maxAge) {
                this.clearGameState();
                return null;
            }

            // Validate the state structure
            if (!parsedState.grid || !Array.isArray(parsedState.grid) || 
                parsedState.grid.length !== 4 || 
                typeof parsedState.score !== 'number') {
                return null;
            }

            return {
                grid: parsedState.grid,
                score: parsedState.score,
                over: parsedState.over || false,
                won: parsedState.won || false,
                keepPlaying: parsedState.keepPlaying || false
            };
        } catch (e) {
            console.warn('Could not load game state from localStorage:', e);
            return null;
        }
    }

    /**
     * Clear the saved game state
     */
    clearGameState() {
        try {
            localStorage.removeItem(this.gameStateKey);
        } catch (e) {
            console.warn('Could not clear game state from localStorage:', e);
        }
    }

    /**
     * Check if local storage is available
     * @returns {boolean} True if localStorage is available
     */
    isStorageAvailable() {
        try {
            const test = '__localStorage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Get storage usage information
     * @returns {Object} Storage usage stats
     */
    getStorageInfo() {
        if (!this.isStorageAvailable()) {
            return { available: false };
        }

        try {
            const bestScore = localStorage.getItem(this.bestScoreKey);
            const gameState = localStorage.getItem(this.gameStateKey);
            
            return {
                available: true,
                hasBestScore: !!bestScore,
                hasGameState: !!gameState,
                bestScore: bestScore ? parseInt(bestScore, 10) : 0
            };
        } catch (e) {
            return { available: false, error: e.message };
        }
    }
}

// Create a global instance
window.gameStorage = new GameStorage();
