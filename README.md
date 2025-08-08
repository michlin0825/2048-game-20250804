# 2048 Game

A fully-featured implementation of the popular 2048 sliding puzzle game built with HTML5, CSS3, and JavaScript.

## 📸 Screenshot

![2048 Game in Action](screenshot/2048_screenshot.png)

*The 2048 game featuring smooth animations, multiple themes, and an intuitive interface*

## 🎮 How to Play

- **Objective**: Combine numbered tiles to reach the **2048** tile!
- **Controls**: Use arrow keys (↑↓←→) to slide tiles in any direction
- **Merging**: When two tiles with the same number touch, they merge into one with double the value
- **New Tiles**: After each move, a new tile (2 or 4) appears in a random empty spot
- **Winning**: Reach the 2048 tile to win! You can continue playing to achieve higher scores
- **Game Over**: The game ends when the board is full and no more moves are possible

## 🚀 Features

### Core Gameplay
- ✅ Classic 2048 mechanics with smooth tile sliding
- ✅ Score tracking with best score persistence
- ✅ Win detection (2048 tile) with option to continue
- ✅ Game over detection when no moves are available
- ✅ Automatic game state saving and loading

### User Interface
- ✅ Clean, responsive design that works on all devices
- ✅ Smooth animations for tile movements and merges
- ✅ Color-coded tiles with appropriate contrast
- ✅ Mobile-friendly touch controls and swipe gestures
- ✅ On-screen control buttons for mobile devices

### Advanced Features
- ✅ **Local Storage**: Game state and best score are automatically saved
- ✅ **Multiple Input Methods**: 
  - Arrow keys (recommended)
  - WASD keys
  - Vim-style keys (HJKL)
  - Touch/swipe gestures on mobile
  - On-screen buttons
- ✅ **Responsive Design**: Optimized for desktop, tablet, and mobile
- ✅ **Accessibility**: Proper contrast ratios and keyboard navigation
- ✅ **Performance**: Smooth 60fps animations
- ✅ **Sound Effects**: Procedural audio for moves, merges, wins, and game over
- ✅ **Particle Effects**: Explosion animations when tiles merge
- ✅ **Multiple Themes**: 6 beautiful color schemes including dark mode, neon, retro, nature, and ocean themes

## 🎵 Sound Effects

The game features procedural audio that enhances the gaming experience:

- **Move Sounds**: Subtle whoosh effects when tiles slide
- **Merge Sounds**: Musical tones that increase in pitch with tile values
- **Win Sound**: Triumphant chord progression when reaching 2048
- **Game Over Sound**: Descending tone when no moves are available
- **New Tile Sound**: Gentle pop when new tiles appear

### Audio Controls
- Click the **🔊 Audio** button to toggle sound effects on/off
- Volume is automatically optimized for a pleasant experience
- Audio settings are saved between sessions

## ✨ Particle Effects

Dynamic visual effects make the game more engaging:

- **Merge Explosions**: Colorful particle bursts when tiles combine
- **New Tile Effects**: Gentle convergence animation for appearing tiles
- **Win Celebration**: Spectacular particle shower when reaching 2048
- **Theme Integration**: Particle colors match the selected theme

### Effects Controls
- Click the **✨ Effects** button to toggle particle effects on/off
- Effects are optimized for smooth 60fps performance
- Settings are automatically saved

## 🎨 Multiple Themes

Choose from 6 beautiful themes to customize your gaming experience:

### Available Themes

1. **Classic** - Original 2048 colors with warm earth tones
2. **Dark Mode** - Easy on the eyes with dark backgrounds and light text
3. **Neon Glow** - Cyberpunk-inspired with bright neon colors
4. **Retro Gaming** - 8-bit nostalgia with vibrant retro colors
5. **Nature** - Earth tones and greens inspired by the natural world
6. **Ocean Depths** - Cool blues and teals reminiscent of deep waters

### Theme Features
- **Seamless Switching**: Change themes instantly without losing progress
- **Complete Integration**: All UI elements adapt to the selected theme
- **Particle Harmony**: Particle effects use theme-appropriate colors
- **Persistent Selection**: Your theme choice is saved between sessions

## 🎯 Controls

### Keyboard Controls
- **Arrow Keys**: ↑↓←→ (Primary method)
- **WASD**: W(up), A(left), S(down), D(right)
- **Vim Style**: K(up), H(left), J(down), L(right)
- **R Key**: Restart game

### Mobile Controls
- **Swipe Gestures**: Swipe in any direction to move tiles
- **On-Screen Buttons**: Tap the directional buttons below the game board

## 📱 Mobile Support

The game is fully optimized for mobile devices with:
- Touch and swipe gesture support
- Responsive layout that adapts to screen size
- On-screen control buttons for easy access
- Optimized tile sizes and fonts for mobile viewing
- Prevention of unwanted scrolling and zooming

## 💾 Data Persistence

- **Best Score**: Automatically saved and persists between sessions
- **Game State**: Current game is saved automatically and restored when you return
- **Auto-Cleanup**: Saved games older than 24 hours are automatically cleared

## 🎨 Visual Design

### Tile Colors
- **2, 4**: Light colors with dark text
- **8, 16, 32, 64**: Orange gradient with white text
- **128, 256, 512**: Yellow gradient with white text
- **1024, 2048**: Gold gradient with white text
- **4096+**: Dark theme for super tiles

### Animations
- **New Tiles**: Appear with a scale-in animation
- **Merged Tiles**: Pop effect to indicate successful merge
- **Tile Movement**: Smooth sliding transitions
- **Score Updates**: Animated score changes

## 🏗️ Technical Implementation

### Architecture
```
2048-game/
├── index.html          # Main game page and structure
├── css/
│   └── styles.css      # Complete styling with animations
├── js/
│   ├── game.js         # Core game logic and mechanics
│   ├── ui.js           # User interface and input handling
│   └── storage.js      # Local storage management
└── README.md           # This file
```

### Key Components

1. **Game Logic** (`game.js`)
   - Grid management and tile operations
   - Move validation and execution
   - Score calculation and win/lose detection
   - Game state persistence

2. **User Interface** (`ui.js`)
   - DOM manipulation and rendering
   - Animation handling
   - Input event management (keyboard, touch, mouse)
   - Mobile gesture recognition

3. **Storage Management** (`storage.js`)
   - Local storage operations
   - Game state serialization
   - Best score tracking
   - Data validation and cleanup

## 🚀 Getting Started

1. **Download**: Save all files to a folder on your computer
2. **Open**: Double-click `index.html` to open in your web browser
3. **Play**: Use arrow keys or swipe to start playing!

### Browser Compatibility
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Game Strategy Tips

1. **Corner Strategy**: Keep your highest tile in a corner
2. **Build in One Direction**: Try to build tiles in one direction (usually up or left)
3. **Don't Chase Small Tiles**: Focus on building larger combinations
4. **Plan Ahead**: Think about the consequences of each move
5. **Keep Options Open**: Don't fill up the board too quickly

## 🔧 Customization

The game is built with modular code that makes it easy to customize:

- **Grid Size**: Change `this.size` in `game.js` (currently 4x4)
- **Tile Values**: Modify tile generation probability in `addRandomTile()`
- **Colors**: Update tile colors in `styles.css`
- **Animations**: Adjust animation timing and effects in CSS
- **Win Condition**: Change target value from 2048 to any power of 2

## 📊 Performance

- **Lightweight**: Total size under 50KB
- **Fast Loading**: No external dependencies
- **Smooth Animations**: 60fps performance on modern devices
- **Memory Efficient**: Minimal memory footprint
- **Battery Friendly**: Optimized for mobile battery life

## 🐛 Troubleshooting

### Common Issues

1. **Game Won't Load**
   - Ensure all files are in the same directory structure
   - Check browser console for JavaScript errors
   - Try refreshing the page

2. **Controls Not Working**
   - Make sure the game area has focus (click on it)
   - Check if browser extensions are interfering
   - Try using different control methods

3. **Mobile Issues**
   - Ensure touch events are enabled
   - Try using on-screen buttons instead of swipes
   - Check if the page is properly zoomed

4. **Score Not Saving**
   - Check if local storage is enabled in your browser
   - Clear browser cache and try again
   - Ensure you're not in private/incognito mode

## 🎉 Enjoy Playing!

Have fun playing 2048! Try to beat your best score and see if you can reach the elusive 2048 tile. The game gets more challenging as the board fills up, so plan your moves carefully!

---

*Built with ❤️ using vanilla HTML, CSS, and JavaScript*
