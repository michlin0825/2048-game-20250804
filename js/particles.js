/**
 * Particle Effects System for 2048 Game
 * Creates explosion and merge animations
 */

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.enabled = true;
        
        this.initialize();
    }

    /**
     * Initialize particle system
     */
    initialize() {
        this.createCanvas();
        this.loadSettings();
        this.startAnimation();
    }

    /**
     * Create particle canvas overlay
     */
    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'particle-canvas';
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '50';
        this.canvas.style.borderRadius = '6px';
        
        this.ctx = this.canvas.getContext('2d');
        
        // Add canvas to game board
        const gameBoard = document.getElementById('game-board');
        if (gameBoard) {
            gameBoard.appendChild(this.canvas);
            this.resizeCanvas();
        }

        // Handle window resize
        window.addEventListener('resize', () => {
            setTimeout(() => this.resizeCanvas(), 100);
        });
    }

    /**
     * Resize canvas to match game board
     */
    resizeCanvas() {
        const gameBoard = document.getElementById('game-board');
        if (!gameBoard || !this.canvas) return;

        const rect = gameBoard.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.canvas.style.width = rect.width + 'px';
        this.canvas.style.height = rect.height + 'px';
    }

    /**
     * Create merge explosion effect
     */
    createMergeExplosion(row, col, tileValue, theme = 'default') {
        if (!this.enabled || !this.canvas) return;

        const gameBoard = document.getElementById('game-board');
        if (!gameBoard) return;

        const rect = gameBoard.getBoundingClientRect();
        const cellSize = rect.width / 4;
        
        // Calculate center position of the tile
        const centerX = (col + 0.5) * cellSize;
        const centerY = (row + 0.5) * cellSize;

        // Get colors based on tile value and theme
        const colors = this.getTileColors(tileValue, theme);
        
        // Create particles
        const particleCount = Math.min(20, Math.max(8, Math.log2(tileValue) * 2));
        
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
            const speed = 2 + Math.random() * 3;
            const size = 2 + Math.random() * 4;
            const life = 0.8 + Math.random() * 0.4;
            
            this.particles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: size,
                maxSize: size,
                life: life,
                maxLife: life,
                color: colors[Math.floor(Math.random() * colors.length)],
                type: 'explosion'
            });
        }

        // Add some sparkle particles for higher values
        if (tileValue >= 128) {
            for (let i = 0; i < 5; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 1 + Math.random() * 2;
                
                this.particles.push({
                    x: centerX + (Math.random() - 0.5) * cellSize * 0.3,
                    y: centerY + (Math.random() - 0.5) * cellSize * 0.3,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: 1 + Math.random() * 2,
                    maxSize: 1 + Math.random() * 2,
                    life: 1 + Math.random() * 0.5,
                    maxLife: 1 + Math.random() * 0.5,
                    color: '#FFD700',
                    type: 'sparkle'
                });
            }
        }
    }

    /**
     * Create new tile appearance effect
     */
    createNewTileEffect(row, col, theme = 'default') {
        if (!this.enabled || !this.canvas) return;

        const gameBoard = document.getElementById('game-board');
        if (!gameBoard) return;

        const rect = gameBoard.getBoundingClientRect();
        const cellSize = rect.width / 4;
        
        const centerX = (col + 0.5) * cellSize;
        const centerY = (row + 0.5) * cellSize;

        // Create gentle appearance particles
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8;
            const distance = 15 + Math.random() * 10;
            
            this.particles.push({
                x: centerX + Math.cos(angle) * distance,
                y: centerY + Math.sin(angle) * distance,
                vx: -Math.cos(angle) * 0.5,
                vy: -Math.sin(angle) * 0.5,
                size: 1 + Math.random(),
                maxSize: 1 + Math.random(),
                life: 0.6,
                maxLife: 0.6,
                color: this.getThemeColor(theme, 'newTile'),
                type: 'converge'
            });
        }
    }

    /**
     * Create win celebration effect
     */
    createWinCelebration(theme = 'default') {
        if (!this.enabled || !this.canvas) return;

        const gameBoard = document.getElementById('game-board');
        if (!gameBoard) return;

        const rect = gameBoard.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Create celebration burst
        for (let i = 0; i < 50; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 3 + Math.random() * 5;
            const size = 2 + Math.random() * 4;
            
            this.particles.push({
                x: centerX,
                y: centerY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1, // Slight upward bias
                size: size,
                maxSize: size,
                life: 1.5 + Math.random(),
                maxLife: 1.5 + Math.random(),
                color: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][Math.floor(Math.random() * 5)],
                type: 'celebration'
            });
        }
    }

    /**
     * Get tile colors based on value and theme
     */
    getTileColors(tileValue, theme) {
        const colorSets = {
            default: {
                2: ['#eee4da', '#ede0c8'],
                4: ['#ede0c8', '#f2b179'],
                8: ['#f2b179', '#f59563'],
                16: ['#f59563', '#f67c5f'],
                32: ['#f67c5f', '#f65e3b'],
                64: ['#f65e3b', '#edcf72'],
                128: ['#edcf72', '#edcc61'],
                256: ['#edcc61', '#edc850'],
                512: ['#edc850', '#edc53f'],
                1024: ['#edc53f', '#edc22e'],
                2048: ['#edc22e', '#FFD700'],
                super: ['#3c3a32', '#2c2a22']
            },
            dark: {
                2: ['#4a4a4a', '#5a5a5a'],
                4: ['#5a5a5a', '#6a6a6a'],
                8: ['#7a4a7a', '#8a5a8a'],
                16: ['#4a7a4a', '#5a8a5a'],
                32: ['#7a7a4a', '#8a8a5a'],
                64: ['#7a4a4a', '#8a5a5a'],
                128: ['#4a4a7a', '#5a5a8a'],
                256: ['#7a7a7a', '#8a8a8a'],
                512: ['#9a4a4a', '#aa5a5a'],
                1024: ['#4a9a4a', '#5aaa5a'],
                2048: ['#9a9a4a', '#aaaa5a'],
                super: ['#ffffff', '#f0f0f0']
            },
            neon: {
                2: ['#ff00ff', '#ff44ff'],
                4: ['#00ffff', '#44ffff'],
                8: ['#ffff00', '#ffff44'],
                16: ['#ff0080', '#ff4480'],
                32: ['#8000ff', '#8844ff'],
                64: ['#00ff80', '#44ff80'],
                128: ['#ff8000', '#ff8844'],
                256: ['#0080ff', '#4480ff'],
                512: ['#80ff00', '#80ff44'],
                1024: ['#ff0040', '#ff4440'],
                2048: ['#40ff00', '#40ff44'],
                super: ['#ffffff', '#f0f0f0']
            }
        };

        const themeColors = colorSets[theme] || colorSets.default;
        
        if (tileValue > 2048) {
            return themeColors.super;
        }
        
        return themeColors[tileValue] || themeColors[2];
    }

    /**
     * Get theme-specific colors
     */
    getThemeColor(theme, type) {
        const colors = {
            default: {
                newTile: '#776e65',
                celebration: '#FFD700'
            },
            dark: {
                newTile: '#ffffff',
                celebration: '#00ffff'
            },
            neon: {
                newTile: '#ff00ff',
                celebration: '#ffff00'
            }
        };

        return colors[theme]?.[type] || colors.default[type];
    }

    /**
     * Update and render particles
     */
    update() {
        if (!this.ctx || !this.canvas) return;

        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Apply gravity for some particle types
            if (particle.type === 'explosion' || particle.type === 'celebration') {
                particle.vy += 0.1;
            }
            
            // Update life
            particle.life -= 0.016; // ~60fps
            
            // Update size based on life
            const lifeRatio = particle.life / particle.maxLife;
            particle.size = particle.maxSize * lifeRatio;
            
            // Remove dead particles
            if (particle.life <= 0) {
                this.particles.splice(i, 1);
                continue;
            }
            
            // Render particle
            this.renderParticle(particle, lifeRatio);
        }
    }

    /**
     * Render individual particle
     */
    renderParticle(particle, lifeRatio) {
        this.ctx.save();
        
        // Set alpha based on life
        this.ctx.globalAlpha = lifeRatio;
        
        // Set color
        this.ctx.fillStyle = particle.color;
        
        // Draw particle based on type
        switch (particle.type) {
            case 'sparkle':
                this.drawStar(particle.x, particle.y, particle.size);
                break;
            case 'celebration':
                this.drawConfetti(particle.x, particle.y, particle.size);
                break;
            default:
                this.drawCircle(particle.x, particle.y, particle.size);
                break;
        }
        
        this.ctx.restore();
    }

    /**
     * Draw circle particle
     */
    drawCircle(x, y, size) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, size, 0, Math.PI * 2);
        this.ctx.fill();
    }

    /**
     * Draw star particle
     */
    drawStar(x, y, size) {
        const spikes = 5;
        const outerRadius = size;
        const innerRadius = size * 0.5;
        
        this.ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const angle = (i * Math.PI) / spikes;
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            
            if (i === 0) {
                this.ctx.moveTo(px, py);
            } else {
                this.ctx.lineTo(px, py);
            }
        }
        this.ctx.closePath();
        this.ctx.fill();
    }

    /**
     * Draw confetti particle
     */
    drawConfetti(x, y, size) {
        this.ctx.fillRect(x - size/2, y - size/2, size, size * 2);
    }

    /**
     * Start animation loop
     */
    startAnimation() {
        const animate = () => {
            this.update();
            this.animationId = requestAnimationFrame(animate);
        };
        animate();
    }

    /**
     * Stop animation loop
     */
    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    /**
     * Toggle particle effects
     */
    toggle() {
        this.enabled = !this.enabled;
        this.saveSettings();
        
        if (!this.enabled) {
            this.particles = [];
            if (this.ctx) {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            }
        }
        
        return this.enabled;
    }

    /**
     * Save settings to localStorage
     */
    saveSettings() {
        try {
            localStorage.setItem('2048-particles-enabled', this.enabled.toString());
        } catch (e) {
            console.warn('Could not save particle settings:', e);
        }
    }

    /**
     * Load settings from localStorage
     */
    loadSettings() {
        try {
            const enabled = localStorage.getItem('2048-particles-enabled');
            if (enabled !== null) {
                this.enabled = enabled === 'true';
            }
        } catch (e) {
            console.warn('Could not load particle settings:', e);
        }
    }

    /**
     * Clean up resources
     */
    destroy() {
        this.stopAnimation();
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
}

// Create global particle system instance
window.particleSystem = new ParticleSystem();
