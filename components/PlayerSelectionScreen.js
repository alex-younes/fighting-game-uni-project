// Preload images
   const alexIdleImage = new Image();
   alexIdleImage.src = './assets/Alex/idle.png';  

   const sarahIdleImage = new Image();
   sarahIdleImage.src = './assets/Sarah/idle.png';  

   const gaiaIdleImage = new Image();
   gaiaIdleImage.src = './assets/Gaia/idle.png';  

   const menuBackgroundImage = new Image();
   menuBackgroundImage.src = './assets/menu.png';

   const alexPortraitImage = new Image();
   alexPortraitImage.src = './assets/Alex.png';  

class Particle {
    constructor(canvas) {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        
        this.size = Math.random() * 1.5 + 0.5;
        
        // Calculate angle towards bottom-right corner
        const angle = Math.PI / 4; // 45 degrees
        const speed = Math.random() * 0.3 + 0.2;
        
        // Use trigonometry to calculate x and y speeds
        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;
        
        this.angle = Math.random() * 360;
        this.angleSpeed = Math.random() * 0.005 - 0.0025;
        this.amplitude = Math.random() * 0.8;
        
        this.opacity = Math.random() * 0.3 + 0.2;
    }

    resetPosition(canvas) {
        if (Math.random() > 0.5) {
            this.x = Math.random() * canvas.width;
            this.y = -10;
        } else {
            this.x = -10;
            this.y = Math.random() * canvas.height;
        }
    }

    update(canvas) {
        this.y += this.speedY;
        this.x += this.speedX;
        
        this.angle += this.angleSpeed;
        this.y += Math.sin(this.angle) * this.amplitude;
        this.x += Math.cos(this.angle) * this.amplitude;
        
        // Reset when particle goes off screen
        if (this.x > canvas.width || this.y > canvas.height) {
            this.resetPosition(canvas);
        }
    }

    draw(c) {
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        c.fill();
    }
}

class PlayerSelectionScreen {
    constructor() {
        this.isActive = true;
        this.characters = [
            { 
                name: 'ALEX', 
                color: '#ff69b4',
                previewSize: 250,  // Default size
                portrait: './assets/Alex.png',  // Add portrait property
                sprites: {
                    idle: {
                        image: alexIdleImage,
                        frameCount: 2,
                        frameInterval: 25
                    }
                }
            },
            { 
                name: 'SARAH', 
                color: '#4169e1',
                previewSize: 250,  // Default size
                sprites: {
                    idle: {
                        image: sarahIdleImage,
                        frameCount: 6,
                        frameInterval: 17
                    }
                }
            },
            { 
                name: 'GAIA', 
                color: '#32cd32',
                previewSize: 250,  // Smaller size for Gaia //dwdwdwada
                sprites: {
                    idle: {
                        image: gaiaIdleImage,
                        frameCount: 5,
                        frameInterval: 13,
                        scale: 0.5,
                        xOffset: 50,
                        xOffsetLeft: -50
                    }  
                }
            }
        ]; ///dwdawdwaadawd dwadaw dwadaw

        // Add the coming soon characters to a separate property
        this.comingSoonCharacters = [
            {
                name: 'GEO',
                color: '#808080', // Gray color for coming soon
                isComingSoon: true
            },
            {
                name: 'VANI',
                color: '#808080', // Gray color for coming soon
                isComingSoon: true
            }
        ];

        this.player1Selection = {
            currentIndex: 0,
            confirmed: false,
            frameIndex: 0,
            frameTimer: 0
        };
        
        this.player2Selection = {
            currentIndex: 0,
            confirmed: false,
            frameIndex: 0,
            frameTimer: 0
        };

        this.particles = Array(150).fill().map(() => new Particle(document.querySelector('canvas')));

        // Add background animation properties
        this.backgroundFrame = 0;
        this.backgroundFrameCount = 19; // Changed from 8 to 19 frames
        this.backgroundFrameTimer = 0;
        this.backgroundFrameInterval = 8; // Adjust for animation speed

        // Add instruction panel properties
        this.showInstructions = false;
        this.instructionsData = {
            'ALEX': {
                p1moves: [
                    { key: 'SPACE', description: 'Basic Attack' },
                    { key: 'E', description: 'Special Attack' },
                    { key: 'F', description: 'Ultimate Attack' },
                    { key: 'W', description: 'Jump' },
                    { key: 'A/D', description: 'Move Left/Right' },
                    { key: 'S', description: 'Back Step' }
                ],
                p2moves: [
                    { key: '4', description: 'Basic Attack' },
                    { key: '8', description: 'Special Attack' },
                    { key: '9', description: 'Ultimate Attack' },
                    { key: '↑', description: 'Jump' },
                    { key: '←/→', description: 'Move Left/Right' },
                    { key: '↓', description: 'Back Step' }
                ]
            },
            'SARAH': {
                p1moves: [
                    { key: 'SPACE', description: 'Sword Combo' },
                    { key: 'E', description: 'Special Slash' },
                    { key: 'F', description: 'Ultimate Technique' },
                    { key: 'W', description: 'Jump' },
                    { key: 'A/D', description: 'Move Left/Right' },
                    { key: 'S', description: 'Back Step' }
                ],
                p2moves: [
                    { key: '4', description: 'Sword Combo' },
                    { key: '8', description: 'Special Slash' },
                    { key: '9', description: 'Ultimate Technique' },
                    { key: '↑', description: 'Jump' },
                    { key: '←/→', description: 'Move Left/Right' },
                    { key: '↓', description: 'Back Step' }
                ]
            },
            'GAIA': {
                p1moves: [
                    { key: 'SPACE', description: 'Basic Combo' },
                    { key: 'E', description: 'Energy Blast' },
                    { key: 'F', description: 'Ultimate Power' },
                    { key: 'W', description: 'Jump' },
                    { key: 'A/D', description: 'Move Left/Right' },
                    { key: 'S', description: 'Back Step' }
                ],
                p2moves: [
                    { key: '4', description: 'Basic Combo' },
                    { key: '8', description: 'Energy Blast' },
                    { key: '9', description: 'Ultimate Power' },
                    { key: '↑', description: 'Jump' },
                    { key: '←/→', description: 'Move Left/Right' },
                    { key: '↓', description: 'Back Step' }
                ]
            }
        };

        // Add click handler for instructions
        window.addEventListener('keydown', (event) => {
            if (event.key === 'i' || event.key === 'I') {
                this.showInstructions = !this.showInstructions;
            }
        });
    }

    draw(c) {
        if (!this.isActive) return;

        // Update background animation
        this.backgroundFrameTimer++;
        if (this.backgroundFrameTimer >= this.backgroundFrameInterval) {
            this.backgroundFrame = (this.backgroundFrame + 1) % this.backgroundFrameCount;
            this.backgroundFrameTimer = 0;
        }

        // Draw animated background from sprite sheet
        const frameWidth = menuBackgroundImage.width / this.backgroundFrameCount;
        const frameHeight = menuBackgroundImage.height;
        c.drawImage(
            menuBackgroundImage,
            this.backgroundFrame * frameWidth, 0,
            frameWidth, frameHeight,
            0, 0,
            c.canvas.width, c.canvas.height
        );

        // Draw and update particles
        this.particles.forEach(particle => {
            particle.update(c.canvas);
            particle.draw(c);
        });

        // Draw preview animations
        this.drawCharacterPreview(c, this.characters[this.player1Selection.currentIndex], true);
        this.drawCharacterPreview(c, this.characters[this.player2Selection.currentIndex], false);

        // Update the "CHOOSE YOUR FIGHTER" text styling
        c.save();
        
        // Calculate center coordinates for consistent positioning
        const titleX = c.canvas.width / 2;
        const titleY = 240;
        
        c.font = 'bold 48px Arial';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        
        // Add outer glow (same as VS)
        c.shadowColor = '#9333EA';
        c.shadowBlur = 30;
        c.shadowOffsetX = 0;
        c.shadowOffsetY = 0;
        
        // Draw outer stroke
        c.strokeStyle = '#ffffff';
        c.lineWidth = 8;
        c.strokeText('CHOOSE YOUR FIGHTER', titleX, titleY);  //dwaadawdawdaw dwaaw
        
        // Create gradient (matching VS gradient)
        const titleGradient = c.createLinearGradient(
            titleX - 50, titleY - 50,
            titleX + 50, titleY + 50
        );
        titleGradient.addColorStop(0, '#ff69b4');    // Hot pink
        titleGradient.addColorStop(1, '#ffb6c1');    // Light pink
        c.fillStyle = titleGradient;
        c.fillText('CHOOSE YOUR FIGHTER', titleX, titleY);
        
        // Restore the context state
        c.restore();

        // Draw character options
        this.drawCharacterOptions(c); 

        // Draw player selections
        this.drawPlayerSelection(c, this.player1Selection, 1);
        this.drawPlayerSelection(c, this.player2Selection, 2);

        // Draw instructions
        c.font = '14px Arial';
        c.fillStyle = '#ffffff';
        c.fillText('P1: A/D to move,  SPACE to select,  E to cancel selection', c.canvas.width * 0.25, c.canvas.height - 20);
        c.fillText('P2: ←/→ to move,  ENTER to select,  L to cancel selection', c.canvas.width * 0.75, c.canvas.height - 20);

        // Create dramatic VS effect
        c.save();
        
        // Calculate center coordinates
        const centerX = c.canvas.width / 2;
        const centerY = c.canvas.height / 2;
        
        // Main VS text
        c.font = 'bold 120px Arial';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        
        // Outer glow
        c.shadowColor = '#9333EA';
        c.shadowBlur = 30;
        c.shadowOffsetX = 0;
        c.shadowOffsetY = 0;
        
        // First layer (outer stroke)
        c.strokeStyle = '#ffffff';
        c.lineWidth = 8;
        c.strokeText('VS', centerX, centerY);
        
        // Second layer (inner fill) - Pink gradient
        const gradient = c.createLinearGradient(
            centerX - 50, centerY - 50,
            centerX + 50, centerY + 50
        );
        gradient.addColorStop(0, '#ff69b4');    // Hot pink
        gradient.addColorStop(1, '#ffb6c1');    // Light pink
        c.fillStyle = gradient;
        c.fillText('VS', centerX, centerY);
        
        // Restore the context state
        c.restore();

        // Draw instructions panel
        this.drawInstructionsPanel(c);
        
        // Add instruction text
        if (!this.showInstructions) {
            c.font = '16px Arial';
            c.fillStyle = '#ffffff';
            c.textAlign = 'center';
            c.fillText('Press I for move list', c.canvas.width/2, c.canvas.height - 40);
        }
    }

    drawCharacterOptions(c) {
        const gridWidth = 4;  // Increased from 3 to 4 to accommodate the new box
        const cellSize = 100;  
        const spacing = 30;    
        const bottomMargin = 80;  
        const borderSize = 4;  
        
        const totalWidth = (cellSize * gridWidth) + (spacing * (gridWidth - 1));
        const startX = (c.canvas.width - totalWidth) / 2;
        const startY = c.canvas.height - bottomMargin - cellSize;
        
        // Draw existing characters
        this.characters.forEach((char, index) => {
            const x = startX + (index * (cellSize + spacing));
            const y = startY;
            
            // Draw outer border (darker shade)
            c.fillStyle = '#1a1a1a';
            c.fillRect(x - borderSize, y - borderSize, 
                      cellSize + (borderSize * 2), 
                      cellSize + (borderSize * 2));
            
            // Draw inner box background with gradient
            const gradient = c.createLinearGradient(x, y, x, y + cellSize);
            gradient.addColorStop(0, '#2a2a2a');    // Darker top
            gradient.addColorStop(1, '#3a3a3a');    // Lighter bottom
            c.fillStyle = gradient;
            c.fillRect(x, y, cellSize, cellSize);
            
            // Draw pixel-style inner border highlight (top and left)
            c.fillStyle = 'rgba(255, 255, 255, 0.1)';
            c.fillRect(x, y, cellSize, borderSize);           // Top
            c.fillRect(x, y, borderSize, cellSize);           // Left
            
            // Draw pixel-style inner border shadow (bottom and right)
            c.fillStyle = 'rgba(0, 0, 0, 0.2)';
            c.fillRect(x, y + cellSize - borderSize, cellSize, borderSize);    // Bottom
            c.fillRect(x + cellSize - borderSize, y, borderSize, cellSize);    // Right
            
            // Draw character name with pixel-style shadow
            c.font = 'bold 24px Arial';
            
            // Draw text shadow
            c.fillStyle = 'rgba(0, 0, 0, 0.5)';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.fillText(char.name, x + cellSize/2 + 2, y + cellSize/2 + 2);
            
            // Draw main text
            c.fillStyle = char.color;
            c.fillText(char.name, x + cellSize/2, y + cellSize/2);
        });

        // Draw coming soon character boxes
        this.comingSoonCharacters.forEach((comingSoonChar, index) => {
            const comingSoonIndex = this.characters.length + index;
            const x = startX + (comingSoonIndex * (cellSize + spacing));
            const y = startY;
            
            // Draw outer border (darker shade)
            c.fillStyle = '#1a1a1a';
            c.fillRect(x - borderSize, y - borderSize, 
                      cellSize + (borderSize * 2), 
                      cellSize + (borderSize * 2));
            
            // Draw inner box with darker background for coming soon
            const gradient = c.createLinearGradient(x, y, x, y + cellSize);
            gradient.addColorStop(0, '#1a1a1a');    // Darker top
            gradient.addColorStop(1, '#2a2a2a');    // Lighter bottom
            c.fillStyle = gradient;
            c.fillRect(x, y, cellSize, cellSize);
            
            // Draw pixel-style borders
            c.fillStyle = 'rgba(255, 255, 255, 0.1)';
            c.fillRect(x, y, cellSize, borderSize);           // Top
            c.fillRect(x, y, borderSize, cellSize);           // Left
            
            c.fillStyle = 'rgba(0, 0, 0, 0.2)';
            c.fillRect(x, y + cellSize - borderSize, cellSize, borderSize);    // Bottom
            c.fillRect(x + cellSize - borderSize, y, borderSize, cellSize);    // Right
            
            // Draw character name
            c.font = 'bold 24px Arial';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            
            // Draw text shadow
            c.fillStyle = 'rgba(0, 0, 0, 0.5)';
            c.fillText(comingSoonChar.name, x + cellSize/2 + 2, y + cellSize/2 - 10);
            
            // Draw main text
            c.fillStyle = comingSoonChar.color;
            c.fillText(comingSoonChar.name, x + cellSize/2, y + cellSize/2 - 10);

            // Draw "COMING SOON" text
            c.font = 'bold 12px Arial';
            c.fillStyle = '#ff69b4';
            c.fillText('COMING SOON', x + cellSize/2, y + cellSize/2 + 15);
        });
    }

    drawPlayerSelection(c, selection, playerNum) {
        const gridWidth = 4;  // Match the new grid width
        const cellSize = 100;  
        const spacing = 30;    
        const bottomMargin = 80;  
        
        const totalWidth = (cellSize * gridWidth) + (spacing * (gridWidth - 1));
        const startX = (c.canvas.width - totalWidth) / 2;
        const startY = c.canvas.height - bottomMargin - cellSize;
        
        // Only allow selection for actual characters (not coming soon)
        const maxIndex = this.characters.length - 1;
        const currentIndex = Math.min(selection.currentIndex, maxIndex);
        
        const x = startX + (currentIndex * (cellSize + spacing));
        const y = startY;
        
        // Draw both selection boxes with different sizes
        const outerPadding = 5;
        const innerPadding = 2;
        
        // Draw outer box (Player 1 - Red)
        if (playerNum === 1) {
            c.lineWidth = 3;
            c.strokeStyle = selection.confirmed ? '#ffff00' : '#ff0000';
            c.strokeRect(
                x - outerPadding, 
                y - outerPadding, 
                cellSize + (outerPadding * 2), 
                cellSize + (outerPadding * 2)
            );
        }
        
        // Draw inner box (Player 2 - Blue)
        if (playerNum === 2) {
            c.lineWidth = 3;
            c.strokeStyle = selection.confirmed ? '#00ffff' : '#0000ff';
            c.strokeRect(
                x - innerPadding, 
                y - innerPadding, 
                cellSize + (innerPadding * 2), 
                cellSize + (innerPadding * 2)
            );
        }
    }

    handleInput(player, action) {
        const selection = player === 1 ? this.player1Selection : this.player2Selection;
        
        // Allow cancel action even when confirmed
        if (action === 'cancel') {
            if (selection.confirmed) {
                selection.confirmed = false;
                return;
            }
        }
        
        // Don't process other actions if already confirmed
        if (selection.confirmed && action !== 'cancel') return;

        switch(action) {
            case 'left':
                selection.currentIndex = Math.max(0, selection.currentIndex - 1);
                break;
            case 'right':
                // Limit the selection to actual characters (not coming soon)
                selection.currentIndex = Math.min(this.characters.length - 1, selection.currentIndex + 1);
                break;
            case 'select':
                selection.confirmed = true;
                this.checkGameStart();
                break;
            case 'cancel':
                selection.confirmed = false;
                break;
        }
    }

    checkGameStart() {
        if (this.player1Selection.confirmed && this.player2Selection.confirmed) {
            this.isActive = false;
            return {
                player1Character: this.characters[this.player1Selection.currentIndex].name,
                player2Character: this.characters[this.player2Selection.currentIndex].name
            };
        }
        return null;
    }

    reset() {
        console.log('[Selection] Resetting selection screen');
        // Properly reinitialize the selection state
        this.isActive = true;
        this.player1Selection = {
            currentIndex: 0,
            confirmed: false,
            frameIndex: 0,
            frameTimer: 0
        };
        this.player2Selection = {
            currentIndex: 0,
            confirmed: false,
            frameIndex: 0,
            frameTimer: 0
        };

        // Reset particles
        this.particles = Array(150).fill().map(() => new Particle(document.querySelector('canvas')));
    }

    drawCharacterPreview(c, character, isPlayer1) {
        const previewSize = character.previewSize || 200;
        const margin = 50;
        
        // Fixed base position for both platform and character
        const baseX = isPlayer1 
            ? margin 
            : c.canvas.width - previewSize - margin;
        
        // Draw glowing platform effect at the fixed position
        const platformY = c.canvas.height / 2 - previewSize / 2 + previewSize - 20;
        const platformRadius = previewSize / 2.4;
        
        // Create gradient for the platform at the fixed position
        const gradient = c.createRadialGradient(
            baseX + previewSize/2, platformY, 0,
            baseX + previewSize/2, platformY, platformRadius
        );
        
        gradient.addColorStop(0, `${character.color}99`);
        gradient.addColorStop(0.5, `${character.color}44`);
        gradient.addColorStop(1, 'transparent');
        
        // Draw the platform at the fixed position
        c.beginPath();
        c.ellipse(
            baseX + previewSize/2, 
            platformY, 
            platformRadius, 
            platformRadius/3, 
            0, 0, Math.PI * 2
        );
        c.fillStyle = gradient;
        c.fill();

        // Character sprite position with offset
        const xOffset = isPlayer1 
            ? (character.sprites.idle.xOffset || 0)
            : (character.sprites.idle.xOffsetLeft || character.sprites.idle.xOffset || 0);
        const x = baseX + xOffset;
        const y = c.canvas.height / 2 - previewSize / 2;

        // Draw character sprite (existing code)
        const sprite = character.sprites.idle;
        const img = sprite.image;
        const scale = sprite.scale || 1;
        
        // Use player-specific animation properties
        const playerState = isPlayer1 ? this.player1Selection : this.player2Selection;
        
        // Update frame timer
        playerState.frameTimer++;
        if (playerState.frameTimer >= sprite.frameInterval) {
            playerState.frameIndex = (playerState.frameIndex + 1) % sprite.frameCount;
            playerState.frameTimer = 0;
        }

        // Calculate frame dimensions
        const frameWidth = img.width / sprite.frameCount;
        const frameHeight = img.height;

        // Save the current context state
        c.save();
        
        if (!isPlayer1) {
            // For player 2, flip the sprite horizontally
            c.translate(x + previewSize, y);
            c.scale(-1, 1);
            c.drawImage(
                img,
                playerState.frameIndex * frameWidth, 0,
                frameWidth, frameHeight,
                0, 0,
                previewSize * scale, previewSize
            );
        } else {
            // For player 1, draw normally
            c.drawImage(
                img,
                playerState.frameIndex * frameWidth, 0,
                frameWidth, frameHeight,
                x, y,
                previewSize * scale, previewSize
            );
        }

        // Restore the context state
        c.restore();
    }

    // Add new method to draw instructions panel
    drawInstructionsPanel(c) {
        if (!this.showInstructions) return;

        const currentCharP1 = this.characters[this.player1Selection.currentIndex];
        const currentCharP2 = this.characters[this.player2Selection.currentIndex];
        const movesP1 = this.instructionsData[currentCharP1.name].p1moves;
        const movesP2 = this.instructionsData[currentCharP2.name].p2moves;

        // Draw semi-transparent background
        c.fillStyle = 'rgba(0, 0, 0, 0.85)';
        c.fillRect(0, 0, c.canvas.width, c.canvas.height);

        // Draw panels side by side
        const panelWidth = 400;
        const panelHeight = 500;
        const spacing = 20;
        
        // Player 1 Panel
        let panelX = (c.canvas.width - panelWidth*2 - spacing) / 2;
        let panelY = (c.canvas.height - panelHeight) / 2;

        // Draw player 1 panel
        this.drawSingleInstructionPanel(c, panelX, panelY, panelWidth, panelHeight, 
                                      currentCharP1, movesP1, 'PLAYER 1');

        // Player 2 Panel
        panelX += panelWidth + spacing;
        this.drawSingleInstructionPanel(c, panelX, panelY, panelWidth, panelHeight,
                                      currentCharP2, movesP2, 'PLAYER 2');

        // Draw close instruction
        c.font = '16px Arial';
        c.fillStyle = '#ffffff';
        c.textAlign = 'center';
        c.fillText('Press I to close', c.canvas.width/2, panelY + panelHeight + 30);
    }

    drawSingleInstructionPanel(c, x, y, width, height, character, moves, title) {
        // Draw panel background
        c.fillStyle = '#2a2a2a';
        c.fillRect(x, y, width, height);
        
        // Draw border
        c.strokeStyle = character.color;
        c.lineWidth = 4;
        c.strokeRect(x, y, width, height);

        // Draw title
        c.font = 'bold 30px Arial';
        c.fillStyle = character.color;
        c.textAlign = 'center';
        c.fillText(`${title} - ${character.name} MOVES`, x + width/2, y + 50);

        // Draw moves list
        c.font = '20px Arial';
        moves.forEach((move, index) => {
            const yPos = y + 120 + (index * 60);
            
            // Draw key box
            c.fillStyle = '#1a1a1a';
            c.fillRect(x + 40, yPos - 15, 100, 30);
            c.strokeStyle = character.color;
            c.strokeRect(x + 40, yPos - 15, 100, 30);
            
            // Draw key text
            c.fillStyle = '#ffffff';
            c.textAlign = 'center';
            c.fillText(move.key, x + 90, yPos + 5);
            
            // Draw description
            c.textAlign = 'left';
            c.fillText(move.description, x + 160, yPos + 5);
        });
    }
}
export default PlayerSelectionScreen;
