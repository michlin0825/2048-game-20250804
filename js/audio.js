/**
 * Audio Manager for 2048 Game
 * Handles sound effects and audio settings
 */

class AudioManager {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.enabled = true;
        this.volume = 0.3;
        
        this.initialize();
    }

    /**
     * Initialize audio system
     */
    initialize() {
        // Check for Web Audio API support
        if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
            this.audioContext = new (AudioContext || webkitAudioContext)();
            this.createSounds();
        } else {
            console.warn('Web Audio API not supported');
        }

        // Load audio settings from storage
        this.loadSettings();
    }

    /**
     * Create procedural sound effects
     */
    createSounds() {
        if (!this.audioContext) return;

        // Move sound - subtle whoosh
        this.sounds.move = this.createMoveSound();
        
        // Merge sounds - different pitches for different values
        this.sounds.merge2 = this.createMergeSound(220);    // A3
        this.sounds.merge4 = this.createMergeSound(246.94); // B3
        this.sounds.merge8 = this.createMergeSound(277.18); // C#4
        this.sounds.merge16 = this.createMergeSound(311.13); // D#4
        this.sounds.merge32 = this.createMergeSound(349.23); // F4
        this.sounds.merge64 = this.createMergeSound(392);    // G4
        this.sounds.merge128 = this.createMergeSound(440);   // A4
        this.sounds.merge256 = this.createMergeSound(493.88); // B4
        this.sounds.merge512 = this.createMergeSound(554.37); // C#5
        this.sounds.merge1024 = this.createMergeSound(622.25); // D#5
        this.sounds.merge2048 = this.createMergeSound(698.46); // F5
        this.sounds.mergeSuper = this.createMergeSound(783.99); // G5

        // Win sound - triumphant chord
        this.sounds.win = this.createWinSound();
        
        // Game over sound - descending tone
        this.sounds.gameOver = this.createGameOverSound();
        
        // New tile sound - gentle pop
        this.sounds.newTile = this.createNewTileSound();
    }

    /**
     * Create move sound effect
     */
    createMoveSound() {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(150, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.1, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        };
    }

    /**
     * Create merge sound effect
     */
    createMergeSound(frequency) {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            const filterNode = this.audioContext.createBiquadFilter();
            
            oscillator.connect(filterNode);
            filterNode.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.5, this.audioContext.currentTime + 0.05);
            oscillator.frequency.exponentialRampToValueAtTime(frequency, this.audioContext.currentTime + 0.2);
            
            filterNode.type = 'lowpass';
            filterNode.frequency.setValueAtTime(2000, this.audioContext.currentTime);
            filterNode.Q.setValueAtTime(1, this.audioContext.currentTime);
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.2);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.2);
        };
    }

    /**
     * Create win sound effect
     */
    createWinSound() {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 - C major chord
            
            frequencies.forEach((freq, index) => {
                setTimeout(() => {
                    const oscillator = this.audioContext.createOscillator();
                    const gainNode = this.audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(this.audioContext.destination);
                    
                    oscillator.type = 'triangle';
                    oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                    
                    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                    gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, this.audioContext.currentTime + 0.1);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 1);
                    
                    oscillator.start(this.audioContext.currentTime);
                    oscillator.stop(this.audioContext.currentTime + 1);
                }, index * 100);
            });
        };
    }

    /**
     * Create game over sound effect
     */
    createGameOverSound() {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.5);
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.2, this.audioContext.currentTime + 0.1);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.5);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.5);
        };
    }

    /**
     * Create new tile sound effect
     */
    createNewTileSound() {
        return () => {
            if (!this.enabled || !this.audioContext) return;

            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, this.audioContext.currentTime + 0.05);
            oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.15, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.1);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.1);
        };
    }

    /**
     * Play sound effect
     */
    playSound(soundName, tileValue = null) {
        if (!this.enabled || !this.audioContext) return;

        // Resume audio context if suspended (required by some browsers)
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }

        let sound;
        
        if (soundName === 'merge' && tileValue) {
            // Play appropriate merge sound based on tile value
            const soundKey = tileValue > 2048 ? 'mergeSuper' : `merge${tileValue}`;
            sound = this.sounds[soundKey];
        } else {
            sound = this.sounds[soundName];
        }

        if (sound && typeof sound === 'function') {
            try {
                sound();
            } catch (error) {
                console.warn('Error playing sound:', error);
            }
        }
    }

    /**
     * Toggle audio on/off
     */
    toggleAudio() {
        this.enabled = !this.enabled;
        this.saveSettings();
        return this.enabled;
    }

    /**
     * Set volume level
     */
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        this.saveSettings();
    }

    /**
     * Save audio settings to localStorage
     */
    saveSettings() {
        try {
            const settings = {
                enabled: this.enabled,
                volume: this.volume
            };
            localStorage.setItem('2048-audio-settings', JSON.stringify(settings));
        } catch (e) {
            console.warn('Could not save audio settings:', e);
        }
    }

    /**
     * Load audio settings from localStorage
     */
    loadSettings() {
        try {
            const settings = localStorage.getItem('2048-audio-settings');
            if (settings) {
                const parsed = JSON.parse(settings);
                this.enabled = parsed.enabled !== undefined ? parsed.enabled : true;
                this.volume = parsed.volume !== undefined ? parsed.volume : 0.3;
            }
        } catch (e) {
            console.warn('Could not load audio settings:', e);
        }
    }

    /**
     * Get current settings
     */
    getSettings() {
        return {
            enabled: this.enabled,
            volume: this.volume,
            supported: !!this.audioContext
        };
    }
}

// Create global audio manager instance
window.audioManager = new AudioManager();
