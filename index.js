import { canvas, c, CANVAS_WIDTH, CANVAS_HEIGHT, gravity } from './utils/constants.js'
import Sprite from './classes/AlexSprite.js'
import PlayerOneKeyListener from './components/PlayerOneKeyListener.js'
import PlayerTwoKeyListener from './components/PlayerTwoKeyListener.js'
import Arena from './components/Arena.js'
import Camera from './components/Camera.js'
import SarahSprite from './classes/SarahSprite.js'
import PlayerSelectionScreen from './components/PlayerSelectionScreen.js'
import PlayerOneSelector from './components/PlayerOneSelector.js'
import PlayerTwoSelector from './components/PlayerTwoSelector.js'
import GaiaSprite from './classes/GaiaSprite.js'
import LoadingScreen from './components/LoadingScreen.js'

canvas.width = CANVAS_WIDTH
canvas.height = CANVAS_HEIGHT

// Initialize game state and components
let gameState = 'loading'
let player1, player2, player1Controls, player2Controls, arena, camera
let winner = null
let loadingScreen = new LoadingScreen()
let backgroundMusic;
let announcementStartTime = 0;
const ANNOUNCEMENT_DURATION = 650; // 0.8 seconds in milliseconds
const fightSound = new Audio('./assets/fightsfx.mp3');
fightSound.volume = 1;
let waitingForStart = true;
window.waitingForStart = waitingForStart;


// Initialize selection screen
const selectionScreen = new PlayerSelectionScreen()
const player1Selector = new PlayerOneSelector(selectionScreen)
const player2Selector = new PlayerTwoSelector(selectionScreen)

// Create arena and camera immediately to prevent recreation
arena = new Arena()
camera = new Camera(arena)

function loadBackgroundMusic() {
    backgroundMusic = new Audio('./assets/menu.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.5;
    backgroundMusic.currentTime = 0.8;
}

function playBackgroundMusic() {
    if (!backgroundMusic) {
        console.log('[Debug] Loading background music');
        loadBackgroundMusic();
    }
    
    console.log('[Debug] Attempting to play menu music');
    backgroundMusic.currentTime = 0.8;
    
    backgroundMusic.play()
        .then(() => {
            console.log('[Audio] Menu music started successfully');
        })
        .catch(error => {
            console.error('[Audio] Menu music failed to play:', error);
            setTimeout(() => {
                console.log('[Debug] Retrying to play menu music');
                loadBackgroundMusic();
                backgroundMusic.play().catch(e => console.error('[Audio] Second attempt failed:', e));
            }, 100);
        });
}

function stopBackgroundMusic() {
    if (backgroundMusic) {
        console.log('[Audio] Stopping menu music');
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }
}

// Load assets
async function loadAssets() {
    // Load images, audio, and other assets here
    // You can use a library like Howler.js for audio loading
    // Example: await loadImage('path/to/image.png')
    
    // Simulate loading delay for demonstration purposes
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Load background music
    loadBackgroundMusic();
}

function startGame() {
    gameState = 'selection'
    loadingScreen.isLoading = false

    // Play background music when the selection screen is shown
    playBackgroundMusic();
}

function initializeGame(selections) {
    // Calculate initial positions to ensure proper spacing
    const startingGap = 400;
    const player1X = (CANVAS_WIDTH - startingGap) / 2;
    const player2X = player1X + startingGap;

    // Create players based on selections
    if (selections.player1Character === 'ALEX') {
        player1 = new Sprite({
            position: { x: player1X, y: 0 },
            isPlayer: true,
            playerSide: 'left'
        });
    } else if (selections.player1Character === 'SARAH') {
        player1 = new SarahSprite({
            position: { x: player1X, y: 0 },
            isPlayer: true,
            playerSide: 'left'
        });
    } else if (selections.player1Character === 'GAIA') {
        player1 = new GaiaSprite({
            position: { x: player1X, y: 0 },
            isPlayer: true,
            playerSide: 'left'
        });
    }

    if (selections.player2Character === 'ALEX') {
        player2 = new Sprite({
            position: { x: player2X, y: 0 },
            isPlayer: true,
            playerSide: 'right'
        });
    } else if (selections.player2Character === 'SARAH') {
        player2 = new SarahSprite({
            position: { x: player2X, y: 0 },
            isPlayer: true,
            playerSide: 'right'
        });
    } else if (selections.player2Character === 'GAIA') {
        player2 = new GaiaSprite({
            position: { x: player2X, y: 0 },
            isPlayer: true,
            playerSide: 'right'
        });
    }

    // Set opponents for proper facing
    player1.opponent = player2;
    player2.opponent = player1;

    // Force initial facing direction
    player1.isFacingLeft = false;  // Player 1 faces right
    player2.isFacingLeft = true;   // Player 2 faces left

    // Initialize controls with gameState reference
    player1Controls = new PlayerOneKeyListener(player1, () => gameState);
    player2Controls = new PlayerTwoKeyListener(player2, () => gameState);

    // Stop menu music first
    stopBackgroundMusic();

    // Start both fight sound and arena music together
    gameState = 'announcement';
    announcementStartTime = performance.now();
    
    // Play both sounds simultaneously
    fightSound.currentTime = 0;
    arena.startMusic();
    fightSound.play()
        .catch(error => console.error('[Audio] Fight sound failed to play:', error));
}

let lastTime = 0
function animate(currentTime) {
    window.requestAnimationFrame(animate)

    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, canvas.width, canvas.height)

    const deltaTime = currentTime - lastTime
    lastTime = currentTime

    if (waitingForStart) {
        // Draw start screen
        c.fillStyle = '#000000'
        c.fillRect(0, 0, canvas.width, canvas.height)
        
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.font = 'bold 48px Arial'
        c.fillStyle = '#fff'
        c.fillText('Press Any Key to Start', canvas.width / 2, canvas.height / 2)
        // Draw desktop-only disclaimer
        c.font = '24px Arial'
        c.fillText('Desktop only - controls require a keyboard', canvas.width / 2, canvas.height / 2 + 60)
        return;
    }

    if (gameState === 'loading') {
        loadingScreen.draw(c)
    } else if (gameState === 'selection') {
        // Clear and draw selection screen
        c.fillStyle = '#000000'
        c.fillRect(0, 0, canvas.width, canvas.height)
        selectionScreen.draw(c)
        
        const selections = selectionScreen.checkGameStart()
        if (selections) {
            initializeGame(selections)
        }
    } else if (gameState === 'announcement') {
        // Calculate fade based on elapsed time
        const elapsedTime = currentTime - announcementStartTime;
        const progress = Math.min(elapsedTime / ANNOUNCEMENT_DURATION, 1);
        
        // Update camera and draw game state in background
        camera.update(player1, player2, canvas);
        camera.applyTransform(c);
        arena.draw(c, currentTime);
        
        // Draw players
        player1.update(player2, true);
        player2.update(player1, true);
        
        // Reset transform for overlay
        c.setTransform(1, 0, 0, 1, 0, 0);
        
        // Draw health bars
        player1.drawHealth();
        player2.drawHealth();

        // Draw semi-transparent overlay
        c.fillStyle = `rgba(0, 0, 0, ${0.7 * (1 - progress)})`;
        c.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw "FIGHT!" text with fade
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        
        // Add text shadow/glow effect
        c.shadowColor = '#ff0000';
        c.shadowBlur = 20;
        c.shadowOffsetX = 0;
        c.shadowOffsetY = 0;
        
        // Fixed size font, no scaling
        c.font = 'bold 72px Arial';
        
        // Create gradient for text
        const gradient = c.createLinearGradient(
            canvas.width/2 - 100, 
            canvas.height/2 - 50, 
            canvas.width/2 + 100, 
            canvas.height/2 + 50
        );
        gradient.addColorStop(0, '#ff0000');    // Red
        gradient.addColorStop(0.5, '#ffffff');  // White
        gradient.addColorStop(1, '#ff0000');    // Red
        
        c.fillStyle = gradient;
        // Add opacity to the text itself
        c.globalAlpha = 1 - progress;
        c.fillText('FIGHT!', canvas.width/2, canvas.height/2);
        c.globalAlpha = 1; // Reset opacity
        
        // Reset shadow
        c.shadowColor = 'transparent';
        c.shadowBlur = 0

        // Check if announcement is complete
        if (elapsedTime >= ANNOUNCEMENT_DURATION) {
            gameState = 'playing';
        }
    } else if (gameState === 'playing' || gameState === 'gameOver') {
        // Update camera
        camera.update(player1, player2, canvas)
        
        // Apply camera transform
        camera.applyTransform(c)
        
        // Draw arena background
        arena.draw(c, currentTime)
        
        // Only update controls if game is still playing
        if (gameState === 'playing') {
            player1Controls.update()
            player2Controls.update()
            
            // Update facing directions before drawing
            player1.isFacingLeft = player1.position.x > player2.position.x
            player2.isFacingLeft = player2.position.x > player1.position.x
            
            // Check for game over
            if (player1.isDead || player2.isDead) {
                handleGameOver()
            }
        }
        
        // Always update and draw players to continue animations
        player1.update(player2, true)
        player2.update(player1, true)
        
        // Reset camera transform BEFORE drawing UI elements
        c.setTransform(1, 0, 0, 1, 0, 0);
        
        // Only draw health bars if the game is still playing
        if (gameState === 'playing') {
            player1.drawHealth()
            player2.drawHealth()
        }

        // Draw winner announcement if in gameOver state
        if (gameState === 'gameOver') {
            // Reset any camera transformations before drawing overlay
            c.setTransform(1, 0, 0, 1, 0, 0);
            
            // Draw semi-transparent overlay
            c.fillStyle = 'rgba(0, 0, 0, 0.7)'
            c.fillRect(0, 0, canvas.width, canvas.height)
            
            // Center text
            c.textAlign = 'center'
            c.textBaseline = 'middle'
            
            // Draw main text with shadow effect
            c.font = 'bold 72px Arial'
            c.shadowColor = '#000'
            c.shadowBlur = 10
            c.fillStyle = '#fff'
            c.fillText(`${winner} WINS!`, canvas.width / 2, canvas.height / 2)
            
            // Draw "Press SPACE to restart" text
            c.shadowBlur = 5
            c.font = '24px Arial'
            c.fillText('Press SPACE to restart', canvas.width / 2, canvas.height / 2 + 60)
            
            // Reset shadow effects
            c.shadowColor = 'transparent'
            c.shadowBlur = 0
        }
    }
}

// Function to start the game
function startTheGame() {
    if (waitingForStart) {
        waitingForStart = false;
        window.waitingForStart = false;
        loadAssets().then(startGame);
    }
}

// Listen for any key
window.addEventListener('keydown', (event) => {
    if (waitingForStart) {
        startTheGame();
        return;
    }
    
    if (event.code === 'Space' && gameState === 'gameOver') {
        arena.stopMusic();
        console.log('[Audio] Arena music stopped');
        resetGame();
    }
});

// Listen for mouse click
window.addEventListener('click', (event) => {
    if (waitingForStart) {
        startTheGame();
    }
});

// Update resetGame to not handle music (since we're handling it in the event listener)
function resetGame() {
    console.log('[Game] Resetting game state');
    
    // Clear the entire canvas before resetting
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, canvas.width, canvas.height)
    
    // Reset game state
    gameState = 'selection';
    winner = null;
    
    // Reset selection screen
    selectionScreen.reset();
    
    // Reset player selectors
    player1Selector.reset();
    player2Selector.reset();
    
    // Properly cleanup players
    if (player1 && typeof player1.cleanup === 'function') {
        player1.cleanup();
        player1 = null;
    }
    if (player2 && typeof player2.cleanup === 'function') {
        player2.cleanup();
        player2 = null;
    }
    
    player1Controls = null;
    player2Controls = null;
    
    // Reset camera if the method exists
    if (camera && typeof camera.reset === 'function') {
        camera.reset();
    } else {
        console.log('[Debug] Camera reset method not found');
    }

    console.log('[Debug] Playing background music after reset');
    playBackgroundMusic();
}

// Add new function to handle game over
function handleGameOver() {
    if (player1.isDead) {
        winner = 'Player 2'
        gameState = 'gameOver'
        console.log('[Game] Player 2 wins!')
    } else if (player2.isDead) {
        winner = 'Player 1'
        gameState = 'gameOver'
        console.log('[Game] Player 1 wins!')
    }
}

// Start animation with timestamp
animate(0)