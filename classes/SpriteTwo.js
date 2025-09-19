import { c, canvas, gravity } from '../utils/constants.js'
import CharacterHealth from '../components/CharacterHealth.js'
import Sprite from './SpriteAlex.js'

// Load only idle and run sprite sheets for the second character
const idleImage = new Image();
idleImage.src = './assets/idle.png';  // Your second character's idle animation
const runImage = new Image();
runImage.src = './assets/run.png';    // Your second character's run animation
const attack1Image = new Image();
attack1Image.src = './assets/Attack1.png';  // Add this line

class SpriteTwo extends Sprite {
    constructor({ 
        position, 
        color = 'blue',
        width = 80,  // Different collision box width
        height = 280, // Different collision box height
        isPlayer = false,
        playerSide = 'right'
    }) {
        super({ position, color, width, height, isPlayer, playerSide })
        
        // Override render dimensions for the second character
        this.renderWidth = 290  // Different sprite render size
        this.renderHeight = 900
        
        // Custom offset for this character's sprites
        this.renderOffset = {
            x: -100,  // Different offset for second character
            y: -280
        }

        // Override health with 200 instead of 100 for player 2
        if (isPlayer) {
            this.health = new CharacterHealth(
                200, // maxHealth increased to 200
                { 
                    x: playerSide === 'left' ? 50 : canvas.width - 450,
                    y: 50
                },
                playerSide === 'left' ? '#ff3333' : '#3333ff'
            )
        }

        // Add attack properties
        this.isAttacking = false
        this.hasDealtDamage = false
        
        // Update sprites to include attack1
        this.sprites = {
            idle: {
                image: idleImage,
                frameCount: 8,    // Different frame count for idle
                frameInterval: 6  // Different animation speed
            },
            run: {
                image: runImage,
                frameCount: 8,
                frameInterval: 5
            },
            attack1: {
                image: attack1Image,
                frameCount: 6,  // Adjust based on your attack sprite sheet//rgergergerg
                frameInterval: 4
            }
        }

        // Add hitbox configuration for attack1
        this.hitboxConfigs = {
            attack1: {
                width: 60,
                height: 120,
                startDelay: 100,
                duration: 150,
                offset: {
                    x: +15,  // Negative because character is flipped
                    y: 0
                }
            }
        }

        // Initialize with this character's idle animation
        this.currentSprite = this.sprites.idle
        this.frameIndex = 0
        this.frameCount = this.currentSprite.frameCount
        this.frameWidth = this.currentSprite.image.width / this.frameCount
        this.frameHeight = this.currentSprite.image.height
        this.frameTimer = 0
        this.frameInterval = this.currentSprite.frameInterval
    }

    // Override switchSprite to include attack1
    switchSprite(state) {
        // Don't switch if we're in the middle of attack
        if (this.state === 'attack1' && 
            this.frameIndex < this.frameCount - 1) {
            return;
        }

        if (state !== 'idle' && state !== 'run' && state !== 'attack1') return;
        
        if (this.state === state) return;
        
        this.state = state;
        this.currentSprite = this.sprites[state];
        this.frameIndex = 0;
        this.frameCount = this.currentSprite.frameCount;
        this.frameWidth = this.currentSprite.image.width / this.frameCount;
        this.frameHeight = this.currentSprite.image.height;
        this.frameInterval = this.currentSprite.frameInterval;
    }

    update(opponent) {
        // Update animation state based on velocity and attack state
        if (this.state === 'attack1') {
            if (this.frameIndex >= this.frameCount - 1) {
                this.isAttacking = false;
                this.hasDealtDamage = false;
                if (this.velocity.x !== 0) {
                    this.switchSprite('run');
                } else {
                    this.switchSprite('idle');
                }
            }
            // Check for hits during attack animation
            if (opponent && this.checkHitboxCollision(opponent) && !this.hasDealtDamage) {
                opponent.takeDamage(10);  // Deal 10 damage
                this.hasDealtDamage = true;
            }
        } else if (this.velocity.x !== 0) {
            this.switchSprite('run')
        } else {
            this.switchSprite('idle')
        }

        this.draw();
        this.drawHitbox();

        // Update positions
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y

        // Canvas boundary checks
        if (this.position.x < 0) {
            this.position.x = 0
        }
        if (this.position.x + this.width > canvas.width) {
            this.position.x = canvas.width - this.width
        }

        // Ground collision
        if (this.position.y + this.height + this.velocity.y >= canvas.height) {
            this.velocity.y = 0
            this.position.y = canvas.height - this.height
            this.isGrounded = true
        } else {
            this.velocity.y += gravity
            this.isGrounded = false
        }
    }

    // Override the draw method to flip the character
    draw() {
        // Save the current context state
        c.save()
        
        // Determine if sprite needs to be flipped based on opponent position
        if (this.opponent) {
            this.isFacingLeft = this.position.x > this.opponent.position.x
        }
        
        // Calculate the position for drawing
        const drawX = this.position.x + this.renderOffset.x
        
        if (this.isFacingLeft) {
            // Flip the sprite if facing left
            c.translate(drawX + this.renderWidth, this.position.y + this.renderOffset.y)
            c.scale(-1, 1)
            c.drawImage(
                this.currentSprite.image,
                this.frameIndex * this.frameWidth,
                0,
                this.frameWidth,
                this.frameHeight,
                0,
                0,
                this.renderWidth,
                this.renderHeight
            )
        } else {
            // Draw normally if facing right
            c.drawImage(
                this.currentSprite.image,
                this.frameIndex * this.frameWidth,
                0,
                this.frameWidth,
                this.frameHeight,
                drawX,
                this.position.y + this.renderOffset.y,
                this.renderWidth,
                this.renderHeight
            )
        }
        
        // Restore the context
        c.restore()

        // Draw sprite boundaries (using collision dimensions)
        c.strokeStyle = 'blue';  // Changed to blue to distinguish from player 1
        c.lineWidth = 2;
        c.strokeRect(this.position.x, this.position.y, this.width, this.height);

        // Update frame index
        this.frameTimer += 1;
        if (this.frameTimer > this.frameInterval) {
            this.frameIndex = (this.frameIndex + 1) % this.frameCount;
            this.frameTimer = 0;
        }
    }
}

export default SpriteTwo