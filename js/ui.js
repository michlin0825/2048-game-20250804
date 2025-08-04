/**
 * 2048 Game UI Controller
 * Handles user interface updates, animations, and input events
 */

class GameUI {
    constructor(game) {
        this.game = game;
        this.gameBoard = document.getElementById('game-board');
        this.currentScoreElement = document.getElementById('current-score');
        this.bestScoreElement = document.getElementById('best-score');
        this.gameOverElement = document.getElementById('game-over');
        this.gameWonElement = document.getElementById('game-won');
        
        this.tileContainer = null;
        this.inputManager = new InputManager();
        
        this.initialize();
    }

    /**
     * Initialize the UI
     */
    initialize() {
        this.setupGameBoard();
        this.setupEventListeners();
        this.updateDisplay();
    }

    /**
     * Set up the game board HTML structure
     */
    setupGameBoard() {
        // Clear existing content
        this.gameBoard.innerHTML = '';

        // Create grid cells
        for (let i = 0; i < 16; i++) {
            const gridCell = document.createElement('div');
            gridCell.className = 'grid-cell';
            this.gameBoard.appendChild(gridCell);
        }

        // Create tile container
        this.tileContainer = document.createElement('div');
        this.tileContainer.className = 'tile-container';
        this.gameBoard.appendChild(this.tileContainer);
    }

    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Restart button
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restart();
        });

        // Game over try again button
        const gameOverTryAgain = this.gameOverElement.querySelector('.try-again-button');
        if (gameOverTryAgain) {
            gameOverTryAgain.addEventListener('click', () => {
                this.restart();
            });
        }

        // Game won buttons
        const keepGoingButton = this.gameWonElement.querySelector('.keep-going-button');
        const tryAgainButton = this.gameWonElement.querySelector('.try-again-button');
        
        if (keepGoingButton) {
            keepGoingButton.addEventListener('click', () => {
                this.game.keepGoing();
                this.hideGameWon();
                this.updateDisplay();
            });
        }

        if (tryAgainButton) {
            tryAgainButton.addEventListener('click', () => {
                this.restart();
            });
        }

        // Mobile control buttons
        const mobileButtons = {
            'up-btn': 'up',
            'down-btn': 'down',
            'left-btn': 'left',
            'right-btn': 'right'
        };

        Object.entries(mobileButtons).forEach(([buttonId, direction]) => {
            const button = document.getElementById(buttonId);
            if (button) {
                button.addEventListener('click', () => {
                    this.handleMove(direction);
                });
            }
        });

        // Input manager events
        this.inputManager.on('move', (direction) => {
            this.handleMove(direction);
        });

        this.inputManager.on('restart', () => {
            this.restart();
        });
    }

    /**
     * Handle move input
     */
    handleMove(direction) {
        const moved = this.game.move(direction);
        if (moved) {
            this.updateDisplay();
            
            // Show game over or win messages
            setTimeout(() => {
                if (this.game.over) {
                    this.showGameOver();
                } else if (this.game.won && !this.game.keepPlaying) {
                    this.showGameWon();
                }
            }, 150); // Delay to allow animations to complete
        }
    }

    /**
     * Restart the game
     */
    restart() {
        this.game.restart();
        this.hideGameMessages();
        this.updateDisplay();
    }

    /**
     * Update the entire display
     */
    updateDisplay() {
        this.updateScore();
        this.updateGrid();
        
        // Resize particle canvas if it exists
        if (window.particleSystem) {
            setTimeout(() => window.particleSystem.resizeCanvas(), 50);
        }
    }

    /**
     * Update score display
     */
    updateScore() {
        this.currentScoreElement.textContent = this.game.score;
        this.bestScoreElement.textContent = this.game.bestScore;
    }

    /**
     * Update grid display
     */
    updateGrid() {
        // Clear existing tiles
        this.tileContainer.innerHTML = '';

        // Add tiles
        for (let row = 0; row < this.game.size; row++) {
            for (let col = 0; col < this.game.size; col++) {
                const tile = this.game.grid[row][col];
                if (tile) {
                    this.addTile(tile, row, col);
                }
            }
        }
    }

    /**
     * Add a tile to the display
     */
    addTile(tile, row, col) {
        const tileElement = document.createElement('div');
        const value = tile.value;
        
        // Set base classes
        tileElement.className = `tile tile-${value} tile-position-${row}-${col}`;
        
        // Add animation classes
        if (tile.isNew) {
            tileElement.classList.add('tile-new');
        }
        if (tile.isMerged) {
            tileElement.classList.add('tile-merged');
        }

        // Handle super tiles (above 2048)
        if (value > 2048) {
            tileElement.classList.add('tile-super');
        }

        // Set tile content
        tileElement.textContent = value;

        // Add to container
        this.tileContainer.appendChild(tileElement);
    }

    /**
     * Show game over message
     */
    showGameOver() {
        this.gameOverElement.classList.remove('hidden');
    }

    /**
     * Show game won message
     */
    showGameWon() {
        this.gameWonElement.classList.remove('hidden');
    }

    /**
     * Hide game won message
     */
    hideGameWon() {
        this.gameWonElement.classList.add('hidden');
    }

    /**
     * Hide all game messages
     */
    hideGameMessages() {
        this.gameOverElement.classList.add('hidden');
        this.gameWonElement.classList.add('hidden');
    }
}

/**
 * Input Manager
 * Handles keyboard and touch input
 */
class InputManager {
    constructor() {
        this.events = {};
        this.eventTouchStartX = 0;
        this.eventTouchStartY = 0;
        this.listen();
    }

    /**
     * Set up event listeners
     */
    listen() {
        // Keyboard events
        document.addEventListener('keydown', (event) => {
            const modifiers = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
            const mapped = this.mapKeyboardEvent(event);

            if (!modifiers && mapped) {
                event.preventDefault();
                this.emit(mapped.type, mapped.direction);
            }
        });

        // Touch events for mobile
        document.addEventListener('touchstart', (event) => {
            if (event.touches.length > 1) return;
            
            this.eventTouchStartX = event.touches[0].clientX;
            this.eventTouchStartY = event.touches[0].clientY;
            event.preventDefault();
        });

        document.addEventListener('touchmove', (event) => {
            event.preventDefault();
        });

        document.addEventListener('touchend', (event) => {
            if (event.touches.length > 0) return;

            const dx = event.changedTouches[0].clientX - this.eventTouchStartX;
            const dy = event.changedTouches[0].clientY - this.eventTouchStartY;
            const absDx = Math.abs(dx);
            const absDy = Math.abs(dy);

            if (Math.max(absDx, absDy) > 10) {
                const direction = absDx > absDy ? 
                    (dx > 0 ? 'right' : 'left') : 
                    (dy > 0 ? 'down' : 'up');
                
                this.emit('move', direction);
            }
        });
    }

    /**
     * Map keyboard events to game actions
     */
    mapKeyboardEvent(event) {
        const keyMap = {
            38: 'up',    // Up arrow
            40: 'down',  // Down arrow
            37: 'left',  // Left arrow
            39: 'right', // Right arrow
            75: 'up',    // K key (Vim-style)
            74: 'down',  // J key (Vim-style)
            72: 'left',  // H key (Vim-style)
            76: 'right', // L key (Vim-style)
            87: 'up',    // W key (WASD)
            83: 'down',  // S key (WASD)
            65: 'left',  // A key (WASD)
            68: 'right'  // D key (WASD)
        };

        const direction = keyMap[event.which];
        if (direction) {
            return { type: 'move', direction: direction };
        }

        // Restart key (R)
        if (event.which === 82) {
            return { type: 'restart' };
        }

        return null;
    }

    /**
     * Register event listener
     */
    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(callback);
    }

    /**
     * Emit event
     */
    emit(event, data) {
        const callbacks = this.events[event];
        if (callbacks) {
            callbacks.forEach(callback => callback(data));
        }
    }
}

/**
 * Initialize the game UI when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
    window.gameUI = new GameUI(window.game);
    
    // Prevent scrolling on mobile when using arrow keys
    document.addEventListener('touchmove', (e) => {
        e.preventDefault();
    }, { passive: false });
    
    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (event) => {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
});
