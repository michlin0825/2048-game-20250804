/**
 * 2048 Game Logic
 * Core game mechanics and state management
 */

class Game2048 {
    constructor() {
        this.size = 4;
        this.grid = [];
        this.score = 0;
        this.bestScore = 0;
        this.over = false;
        this.won = false;
        this.keepPlaying = false;
        
        this.initialize();
    }

    /**
     * Initialize the game
     */
    initialize() {
        this.setupGrid();
        this.loadBestScore();
        
        // Try to load saved game state
        const savedState = gameStorage.loadGameState();
        if (savedState && this.isValidGameState(savedState)) {
            this.loadGameState(savedState);
        } else {
            this.restart();
        }
    }

    /**
     * Set up empty grid
     */
    setupGrid() {
        this.grid = [];
        for (let i = 0; i < this.size; i++) {
            this.grid[i] = [];
            for (let j = 0; j < this.size; j++) {
                this.grid[i][j] = null;
            }
        }
    }

    /**
     * Restart the game
     */
    restart() {
        this.setupGrid();
        this.score = 0;
        this.over = false;
        this.won = false;
        this.keepPlaying = false;
        
        // Add initial tiles
        this.addRandomTile();
        this.addRandomTile();
        
        this.saveGameState();
    }

    /**
     * Add a random tile (2 or 4) to an empty cell
     */
    addRandomTile() {
        const emptyCells = this.getEmptyCells();
        if (emptyCells.length === 0) return false;

        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        const value = Math.random() < 0.9 ? 2 : 4; // 90% chance for 2, 10% for 4
        
        this.grid[randomCell.row][randomCell.col] = {
            value: value,
            isNew: true,
            isMerged: false
        };

        // Play new tile sound and create particle effect
        if (window.audioManager) {
            window.audioManager.playSound('newTile');
        }
        if (window.particleSystem && window.themeManager) {
            window.particleSystem.createNewTileEffect(
                randomCell.row, 
                randomCell.col, 
                window.themeManager.getCurrentTheme()
            );
        }

        return true;
    }

    /**
     * Get all empty cells
     * @returns {Array} Array of {row, col} objects
     */
    getEmptyCells() {
        const emptyCells = [];
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (!this.grid[i][j]) {
                    emptyCells.push({ row: i, col: j });
                }
            }
        }
        return emptyCells;
    }

    /**
     * Move tiles in the specified direction
     * @param {string} direction - 'up', 'down', 'left', 'right'
     * @returns {boolean} True if move was successful
     */
    move(direction) {
        if (this.over && !this.keepPlaying) return false;

        // Clear previous move flags
        this.clearMoveFlags();

        let moved = false;
        let scoreIncrease = 0;

        // Create a copy of the grid for comparison
        const previousGrid = this.copyGrid();

        switch (direction) {
            case 'left':
                moved = this.moveLeft();
                break;
            case 'right':
                moved = this.moveRight();
                break;
            case 'up':
                moved = this.moveUp();
                break;
            case 'down':
                moved = this.moveDown();
                break;
        }

        if (moved) {
            // Play move sound
            if (window.audioManager) {
                window.audioManager.playSound('move');
            }

            // Calculate score increase from merges and create particle effects
            scoreIncrease = this.calculateScoreIncrease();
            this.createMergeEffects(); // Add particle effects for merged tiles
            this.score += scoreIncrease;

            // Add new random tile
            this.addRandomTile();

            // Check win condition
            if (!this.won && this.checkWin()) {
                this.won = true;
                // Play win sound and create celebration effect
                if (window.audioManager) {
                    window.audioManager.playSound('win');
                }
                if (window.particleSystem && window.themeManager) {
                    window.particleSystem.createWinCelebration(window.themeManager.getCurrentTheme());
                }
            }

            // Check game over condition
            if (this.checkGameOver()) {
                this.over = true;
                // Play game over sound
                if (window.audioManager) {
                    window.audioManager.playSound('gameOver');
                }
            }

            // Update best score
            if (this.score > this.bestScore) {
                this.bestScore = this.score;
                this.saveBestScore();
            }

            // Save game state
            this.saveGameState();
        }

        return moved;
    }

    /**
     * Move tiles left
     */
    moveLeft() {
        let moved = false;
        for (let i = 0; i < this.size; i++) {
            const row = this.grid[i].filter(cell => cell !== null);
            const mergedRow = this.mergeRow(row);
            
            // Pad with nulls
            while (mergedRow.length < this.size) {
                mergedRow.push(null);
            }

            // Check if row changed
            for (let j = 0; j < this.size; j++) {
                if (!this.tilesEqual(this.grid[i][j], mergedRow[j])) {
                    moved = true;
                }
            }

            this.grid[i] = mergedRow;
        }
        return moved;
    }

    /**
     * Move tiles right
     */
    moveRight() {
        let moved = false;
        for (let i = 0; i < this.size; i++) {
            const row = this.grid[i].filter(cell => cell !== null);
            const mergedRow = this.mergeRow(row.reverse()).reverse();
            
            // Pad with nulls at the beginning
            while (mergedRow.length < this.size) {
                mergedRow.unshift(null);
            }

            // Check if row changed
            for (let j = 0; j < this.size; j++) {
                if (!this.tilesEqual(this.grid[i][j], mergedRow[j])) {
                    moved = true;
                }
            }

            this.grid[i] = mergedRow;
        }
        return moved;
    }

    /**
     * Move tiles up
     */
    moveUp() {
        let moved = false;
        for (let j = 0; j < this.size; j++) {
            const column = [];
            for (let i = 0; i < this.size; i++) {
                if (this.grid[i][j]) {
                    column.push(this.grid[i][j]);
                }
            }
            
            const mergedColumn = this.mergeRow(column);
            
            // Update grid column
            for (let i = 0; i < this.size; i++) {
                const newValue = i < mergedColumn.length ? mergedColumn[i] : null;
                if (!this.tilesEqual(this.grid[i][j], newValue)) {
                    moved = true;
                }
                this.grid[i][j] = newValue;
            }
        }
        return moved;
    }

    /**
     * Move tiles down
     */
    moveDown() {
        let moved = false;
        for (let j = 0; j < this.size; j++) {
            const column = [];
            for (let i = 0; i < this.size; i++) {
                if (this.grid[i][j]) {
                    column.push(this.grid[i][j]);
                }
            }
            
            const mergedColumn = this.mergeRow(column.reverse()).reverse();
            
            // Update grid column
            for (let i = 0; i < this.size; i++) {
                const newValue = i >= this.size - mergedColumn.length ? 
                    mergedColumn[i - (this.size - mergedColumn.length)] : null;
                if (!this.tilesEqual(this.grid[i][j], newValue)) {
                    moved = true;
                }
                this.grid[i][j] = newValue;
            }
        }
        return moved;
    }

    /**
     * Merge a row of tiles
     * @param {Array} row - Array of tile objects
     * @returns {Array} Merged row
     */
    mergeRow(row) {
        const merged = [];
        let i = 0;

        while (i < row.length) {
            if (i < row.length - 1 && row[i].value === row[i + 1].value) {
                // Merge tiles
                merged.push({
                    value: row[i].value * 2,
                    isNew: false,
                    isMerged: true
                });
                i += 2; // Skip next tile as it's been merged
            } else {
                // Keep tile as is
                merged.push({
                    value: row[i].value,
                    isNew: false,
                    isMerged: false
                });
                i++;
            }
        }

        return merged;
    }

    /**
     * Check if two tiles are equal
     */
    tilesEqual(tile1, tile2) {
        if (!tile1 && !tile2) return true;
        if (!tile1 || !tile2) return false;
        return tile1.value === tile2.value;
    }

    /**
     * Clear move-specific flags
     */
    clearMoveFlags() {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j]) {
                    this.grid[i][j].isNew = false;
                    this.grid[i][j].isMerged = false;
                }
            }
        }
    }

    /**
     * Create merge effects for merged tiles
     */
    createMergeEffects() {
        if (!window.particleSystem || !window.audioManager || !window.themeManager) return;

        const currentTheme = window.themeManager.getCurrentTheme();
        
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j] && this.grid[i][j].isMerged) {
                    const tileValue = this.grid[i][j].value;
                    
                    // Create particle explosion
                    window.particleSystem.createMergeExplosion(i, j, tileValue, currentTheme);
                    
                    // Play merge sound
                    window.audioManager.playSound('merge', tileValue);
                }
            }
        }
    }

    /**
     * Calculate score increase from merged tiles
     */
    calculateScoreIncrease() {
        let increase = 0;
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j] && this.grid[i][j].isMerged) {
                    increase += this.grid[i][j].value;
                }
            }
        }
        return increase;
    }

    /**
     * Check if player has won (reached 2048)
     */
    checkWin() {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                if (this.grid[i][j] && this.grid[i][j].value === 2048) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * Check if game is over (no valid moves)
     */
    checkGameOver() {
        // Check for empty cells
        if (this.getEmptyCells().length > 0) {
            return false;
        }

        // Check for possible merges
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const currentValue = this.grid[i][j].value;
                
                // Check right neighbor
                if (j < this.size - 1 && this.grid[i][j + 1].value === currentValue) {
                    return false;
                }
                
                // Check bottom neighbor
                if (i < this.size - 1 && this.grid[i + 1][j].value === currentValue) {
                    return false;
                }
            }
        }

        return true;
    }

    /**
     * Continue playing after winning
     */
    keepGoing() {
        this.keepPlaying = true;
        this.saveGameState();
    }

    /**
     * Copy the current grid
     */
    copyGrid() {
        const copy = [];
        for (let i = 0; i < this.size; i++) {
            copy[i] = [];
            for (let j = 0; j < this.size; j++) {
                copy[i][j] = this.grid[i][j] ? { ...this.grid[i][j] } : null;
            }
        }
        return copy;
    }

    /**
     * Load best score from storage
     */
    loadBestScore() {
        this.bestScore = gameStorage.loadBestScore();
    }

    /**
     * Save best score to storage
     */
    saveBestScore() {
        gameStorage.saveBestScore(this.bestScore);
    }

    /**
     * Save current game state
     */
    saveGameState() {
        gameStorage.saveGameState({
            grid: this.grid,
            score: this.score,
            over: this.over,
            won: this.won,
            keepPlaying: this.keepPlaying
        });
    }

    /**
     * Load game state
     */
    loadGameState(state) {
        this.grid = state.grid;
        this.score = state.score;
        this.over = state.over;
        this.won = state.won;
        this.keepPlaying = state.keepPlaying;
    }

    /**
     * Validate game state structure
     */
    isValidGameState(state) {
        if (!state || !state.grid || !Array.isArray(state.grid)) {
            return false;
        }

        if (state.grid.length !== this.size) {
            return false;
        }

        for (let i = 0; i < this.size; i++) {
            if (!Array.isArray(state.grid[i]) || state.grid[i].length !== this.size) {
                return false;
            }
        }

        return true;
    }

    /**
     * Get current game state for UI
     */
    getState() {
        return {
            grid: this.grid,
            score: this.score,
            bestScore: this.bestScore,
            over: this.over,
            won: this.won,
            keepPlaying: this.keepPlaying
        };
    }
}

// Create global game instance
window.game = new Game2048();
