import { c, canvas, gravity } from '../utils/constants.js'
import CharacterHealth from '../components/CharacterHealth.js'
import Projectile from './AlexProjectile.js'

// Load the sprite sheets
const idleImage = new Image();
idleImage.src = './assets/Alex/idle.png';
const runImage = new Image();
runImage.src = './assets/Alex/runn.png';
const attack2Image = new Image();
attack2Image.src = './assets/Alex/attack2.png';
const attack1Image = new Image();
attack1Image.src = './assets/Alex/attack1.png';
const attack3Image = new Image();//dwadawwadwadwafwefeyrjuykiylkuk6nwgrtk9o7t4wgtjnbth hr6ghtr
attack3Image.src = './assets/Alex/attack3.png';
const jumpImage = new Image();
jumpImage.src = './assets/Alex/jump.png';//hrthrthrth//fewfwedawdawdawg
const attack4Image = new Image();
attack4Image.src = './assets/Alex/bankaiOne.png';
const bfollow2Image = new Image();
bfollow2Image.src = './assets/Alex/Bfollow2.png';//dwadawawddwdawdawdwawdawwadawdwawadawddwqdqdxa
const closeAttackImage = new Image();
closeAttackImage.src = './assets/Alex/closeAttack.png';
const bfollow3Image = new Image();
bfollow3Image.src = './assets/Alex/Bfollow3.png';
const damageImage = new Image();
damageImage.src = './assets/Alex/DAMAGE.png'; ///dwdwadqwdqwd
const deathImage = new Image();
deathImage.src = './assets/Alex/Death.png';

// Load sound effects
const runSound = new Audio('./assets/alexSoundFX/running.mp3');
const jumpSound = new Audio('./assets/alexSoundFX/jump.mp3');
const jumpSwooshSound = new Audio('./assets/commonSoundFX/jumpSwooch.mp3');
const attack2Sound = new Audio('./assets/alexSoundFX/attack2.mp3');
const attack1Sound = new Audio('./assets/alexSoundFX/attack1.mp3');
const closeAttackSound = new Audio('./assets/alexSoundFX/closeAttack.mp3');
const attack4Sound = new Audio('./assets/alexSoundFX/AAAAA.wav');
const swoosh2Sound = new Audio('./assets/alexSoundFX/swoosh2.mp3');
const finalAttackSound = new Audio('./assets/alexSoundFX/finalattack.mp3');
const rangedAttackSound = new Audio('./assets/alexSoundFX/rangedattack.mp3');
const getssuSound = new Audio('./assets/alexSoundFX/getssu.mp3');
const escapeSound = new Audio('./assets/commonSoundFX/escape.mp3');
escapeSound.volume = 0.3;  // Adjust volume as needed ////dwadawaddaw

// Set volumes for all sound effects
jumpSound.volume = 0.03;
jumpSwooshSound.volume = 0.4;
attack1Sound.volume = 0.6;
attack2Sound.volume = 0.6;
closeAttackSound.volume = 0.6;
runSound.volume = 0.6;  // Also lowering run sound while we're at it
attack4Sound.volume = 0.1;
swoosh2Sound.volume = 0.4;  // Adjust this value as needed
finalAttackSound.volume = 0.2;
rangedAttackSound.volume = 0.5;  // Adjust this value as needed
getssuSound.volume = 0.3;  // Adjust this value as needed //dwadawdawdawaw

class AlexSprite { 
    constructor({ 
        position,
        color = 'red',
        width = 80,
        height = 200, 
        isPlayer = false,
        playerSide = 'left' // 'left' or 'right'  /d/wawawaaw
    }) {
        // Basic properties
        this.position = position
        this.velocity = {
            x: 0,
            y: 0//dwa
        }
        this.width = width
        this.height = height
        this.color = color
        this.jumpPressed = false
        this.isGrounded = false

        // These dimensions will be used for collision detection//deadaf
        this.width = width
        this.height = height
        
        // These dimensions will be used for rendering the sprite
        this.renderWidth = 180
        this.renderHeight = 200
        
        // Offset for rendering the sprite relative to the collision box
        this.renderOffset = {
            right: {
                x: -35,  // Offset when facing right
                y: -15
            },
            left: {
                x: -60,  // Offset when facing left (adjust this value)
                y: -15
            }
        }

        // Adjust sprite position
        this.position.y = canvas.height - this.renderHeight - 400; // Place sprite 20 pixels above the bottom of the canvas

        // Animation states
        this.state = 'idle' // Current animation state
        this.sprites = {
            idle: {
                image: idleImage,
                frameCount: 2,
                frameInterval: 24
            },
            run: {
                image: runImage,
                frameCount: 6, // Adjust based on your running sprite sheet
                frameInterval: 6
            },
            attack2: {
                image: attack2Image,
                frameCount: 11,  // Adjust based on your attack sprite sheet
                frameInterval: 7
            },
            attack1: {
                image: attack1Image,
                frameCount: 5,  // Adjust this based on your attack1 sprite sheet
                frameInterval: 6 //dawdawdwadby7ycuwb
            },
            attack3: {
                image: attack3Image,
                frameCount: 5,  // Adjust based on your attack3 sprite sheet
                frameInterval: 12,
                customFrameIntervals: [
                    12, // Frame 0 -> 1: normal speed ////dwadaw
                    7, // Frame 1 -> 2: normal speed
                    3,  // Frame 2 -> 3: twice as fast
                    4,  // Frame 3 -> 4: twice as fast
                    7   // Frame 4 -> 0: twice as fast (if looping)//hrh6h6h65
                ]
            },
            jump: {
                image: jumpImage,
                frameCount: 6,  // Adjust based on your jump sprite sheet
                frameInterval: 5
            },
            attack4: {
                image: attack4Image,
                frameCount: 8,  // 6 frames as requested
                frameInterval: 8  // Adjust this for attack speed
            },
            bfollow2: {
                image: bfollow2Image,
                frameCount: 6,  // Adjust based on your sprite sheet
                frameInterval: 6
            },
            closeAttack: {
                image: closeAttackImage,
                frameCount: 10,  // 11 frames as specified
                frameInterval: 4  // Adjust this for desired animation speed
            },
            damage: {
                image: damageImage,
                frameCount: 5,  // Single frame
                frameInterval: 15  // How long to show the damage frame/dwadawdwadawdawdawawddwadwa
            },
            death: {
                image: deathImage,
                frameCount: 13,  // 13 frames for death animation
                frameInterval: 3,  // Adjust timing as needed
                loop: false  // Death animation should not loop dawdawdawdawdw
            }
        }
//dawdawdwwa
        // Initialize with idle animation properties
        this.currentSprite = this.sprites.idle
        this.frameIndex = 0;
        this.frameCount = this.currentSprite.frameCount;
        this.frameWidth = this.currentSprite.image.width / this.frameCount;
        this.frameHeight = this.currentSprite.image.height;
        this.frameTimer = 0;
        this.frameInterval = this.currentSprite.frameInterval;

        // Initialize stance first
        this.stance = {
            health: 25,
            isActive: true,
            recoveryTimer: 0,
            recoveryDelay: 2000,
            recoveryRate: 0.01,
            breakTimer: 0,
            breakDuration: 100,
            fastRecoveryRate: 0.9,
            isFastRecovering: false
        };

        // Then initialize health with stance
        if (isPlayer) {
            this.health = new CharacterHealth(
                100, // maxHealth
                { 
                    x: playerSide === 'left' ? 50 : canvas.width - 450,
                    y: 50
                },
                playerSide === 'left' ? '#ff3333' : '#3333ff'
            );
            // Initialize stance meter after health is created
            if (this.health) {
                this.health.setStance(this.stance.health);
            }
        }

        // Add isAttacking flag
        this.isAttacking = false
        this.attackFrame = 0

        // Add playerSide property
        this.playerSide = playerSide
        
        // Define hitbox configurations for each attack type
        this.hitboxConfigs = {
            attack1: {
                width: 40,
                height: 90,
                startDelay: 100,
                duration: 150,
                offset: {
                    x: 20,      // Additional X offset from default position
                    y: 10     // Negative moves up, positive moves down
                }
            },
            attack2: {
                width: 52,
                height: 50,
                hits: [
                    {
                        startDelay: 210,
                        duration: 100,
                        damage: 8,  // First hit does 8 damage
                        offset: {
                            x: 20,      // Additional X offset from default position
                            y: 10   
                        }
                    },
                    {
                        startDelay: 350,  // Second hit starts later
                        duration: 100,
                        damage: 7,   // Second hit does 7 damage
                        offset: {
                            x: 20,      // Additional X offset from default position
                    y: 10  // Second hit aims low
                        }
                    }
                ]
            },
            attack3: {
                width: 40,
                height: 90,
                startDelay: 100,
                duration: 150,
                offset: {
                    x: 20,      // Additional X offset from default position
                    y: 10   
                }
            },
            attack4: {
                width: 70,
                height: 60,
                startDelay: 300,
                duration: 200,
                offset: {
                    x: 10,
                    y: 0
                }
            },
            closeAttack: {
                width: 40,
                height: 90,
                startDelay: 100,
                duration: 150,
                offset: {
                    x: 30,      // Additional X offset from default position
                    y: 10   
                }
            },
        }//grgdrhreh

        // Add hitbox properties
        this.hitbox = {
            width: 0,
            height: 0,
            active: false,
            offset: {
                x: 0,
                y: 0
            }
        }

        // Add isPlayer1 property
        this.isPlayer1 = playerSide === 'left';

        // Add facing direction property
        this.isFacingLeft = false

        // Add new frame control properties
        this.isFramePaused = false;        // Pause animation on current frame
        this.frameDirection = 1;           // 1 for forward, -1 for reverse
        this.frameSpeed = 1;               // Multiplier for animation speed
        this.loopAnimation = true;         // Whether animation should loop
        this.pingPong = false;             // Whether animation should reverse at end

        // Add projectiles array
        this.projectiles = [];

        // Add a flag to track attack4 completion
        this.attack4Completed = false;

        this.isInSpecialAttack = false;
        this.specialAttackPhase = 0;
        this.isVisible = true;

        this.isInBfollow2Animation = false;  // Add this new flag

        // Add this after setting up this.sprites
        console.log('Available sprite animations:', Object.keys(this.sprites));
        if (this.sprites.closeAttack) {
            console.log('closeAttack configuration:', this.sprites.closeAttack);
        } else {
            console.error('closeAttack missing from sprite configurations!');
        }

        // Add opacity property for fading effect
        this.opacity = 1.0;
        this.isFading = false; // Add a flag to track fading state
        this.blinkCount = 0;  // Track number of blinks

        this.bfollow3Effect = {
            active: false,
            position: { x: 0, y: 0 },
            width: 400,
            height: 200,
            image: bfollow3Image,
            frameCount: 3,
            currentFrame: 0,
            frameTimer: 0,
            showDuration: 8,
            pauseDuration: 4,
            damage: 25,
            isVisible: true,
            moveDistance: 150,
            initialPosition: { ...position },
            animationPhase: 'showing'
        };

        // Add new flag to prevent multiple teleports
        this.isTeleporting = false;

        // Add collision properties
        this.collisionWidth = width;
        this.collisionHeight = height;
        this.collisionOffset = { x: 0, y: 0 }; // Adjust as needed

        // Add a flag to track if the run sound is playing
        this.isRunSoundPlaying = false;

        // Add sparks array
        this.sparks = [];
        this.sparkColor = '#ffff00';  // Yellow color for sparks

        // Add property to track damage animation
        this.damageAnimationTimer = 0;
        this.damageAnimationDuration = 15; // Frames to show damage animation //dwqdq3d
        this.isShowingDamageAnimation = false;

        // Add stance-related properties/d/waw
        
        // Add stun properties kahra //dwadawdaw
        this.isStunned = false;
        this.stunTimer = 0;
        this.stunDuration = 600; // 10 seconds in milliseconds dwadawdawdawdwawawdwadawdwa ///dwa

        // Add teleport properties
        this.isBackTeleporting = false;
        this.teleportCooldown = 0;
        this.teleportCooldownDuration = 30; // Adjust this value to control how often they can teleport
        this.blinkCount = 0;
        this.isVisible = true; ///dwdawdawdawdwa
        this.totalBlinkDuration = 10; // 0.8 seconds in millisecondsdwadawwaddwadawdwawdaw

        // Add property to track audio timeouts
        this.pendingAudioTimeouts = [];

        // Add run sound timer properties soudn tiem properties and how much it loops
        this.runSoundTimer = 0;
        this.runSoundInterval = 300; // Milliseconds between each sound play (adjust this value)

        // Add death-related properties
        this.isDead = false;
        this.deathAnimationComplete = false;
    }

    switchSprite(state) {
        // Block all state changes if dead (except initial death animation)
        if (this.isDead && state !== 'death') {
            console.log('[Death] Blocked state change due to death animation');
            return;
        }

        // If teleporting, only block non-attack3 state changes
        if (this.isBackTeleporting && state !== 'idle' && state !== 'attack3') {
            return;
        }

        // If stunned, only allow idle animation
        if (this.isStunned && state !== 'idle') {
            return;
        }

        // Block state changes during special moves unless teleporting
        if (!this.isBackTeleporting && 
            ((this.state === 'attack4' && !this.attack4Completed) ||  
             (this.state === 'bfollow2' && this.isInBfollow2Animation) ||
             (this.bfollow3Effect.active)) && 
            this.frameIndex < this.frameCount - 1) {
            return;
        }
        
        // Block other attack animations from being interrupted (except attack3)
        if (!this.isBackTeleporting && 
            (this.state === 'attack2' || 
             this.state === 'attack1' || 
             this.state === 'closeAttack') && 
            this.frameIndex < this.frameCount - 1) {
            return;
        }

        if (this.state === state) return;
        
        // Play attack sounds when switching to attack states
        if (state === 'attack2') {
            attack2Sound.currentTime = 0;
            attack2Sound.play()
        } else if (state === 'attack1') {
            attack1Sound.currentTime = 0;
            attack1Sound.play()
        } else if (state === 'attack3') {
            closeAttackSound.currentTime = 0;
            getssuSound.currentTime = 0;
            Promise.all([
                closeAttackSound.play(),
                getssuSound.play()
            ]).then(() => {
            }).catch(error => console.error('[Audio Debug] Error playing attack3 sounds:', error));
        } else if (state === 'closeAttack') {
            closeAttackSound.currentTime = 0;
            closeAttackSound.play()
                .catch(error => console.error('[Audio Debug] Error playing closeAttack sound:', error));
        } else if (state === 'attack4') {
            attack4Sound.currentTime = 0;
            swoosh2Sound.currentTime = 0;
            
            Promise.all([
                attack4Sound.play(),
                swoosh2Sound.play()
            ]).then(() => {
            }).catch(error => console.error('[Audio Debug] Error playing initial attack4 sounds:', error));
            
            this.pendingAudioTimeouts = [
                setTimeout(() => {
                    finalAttackSound.currentTime = 0;
                    finalAttackSound.play()
                }, 900),
                setTimeout(() => {
                    rangedAttackSound.currentTime = 0;
                    rangedAttackSound.play()
                }, 1200)
            ];
        }
        
        this.state = state;
        this.currentSprite = this.sprites[state];
        this.frameIndex = 0;
        this.frameCount = this.currentSprite.frameCount;
        this.frameWidth = this.currentSprite.image.width / this.frameCount;
        this.frameHeight = this.currentSprite.image.height;
        this.frameInterval = this.currentSprite.frameInterval;
    }

    draw() {
        if (!this.isVisible && !this.isDead) return;
        
        // Save the current context state
        c.save();
        
        // Only draw shadow when the sprite is on the ground
        if (this.isGrounded) {
            const centerX = this.position.x + this.width / 2;
            const centerY = this.position.y + this.height - 15;

            // Create radial gradient
            const gradient = c.createRadialGradient(
                centerX, centerY, 0,           // Inner circle (center)
                centerX, centerY, this.width/1.2  // Outer circle (radius)
            );

            // Add color stops
            gradient.addColorStop(0, 'rgba(0, 0, 0, 0.35)');    // Center of shadow
            gradient.addColorStop(0.6, 'rgba(0, 0, 0, 0.12)');   // Middle of shadow
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');       // Edge of shadow

            c.fillStyle = gradient;
            c.beginPath();
            c.ellipse(
                centerX,
                centerY,
                this.width / 0.9, // Width of shadow
                40, // Height of shadow
                0,
                0,
                Math.PI * 2
            );
            c.fill();
        }

        // Special handling for death animation
        if (this.isDead) {
            c.save();
            
            // You might want to adjust these values based on your death sprite
            let renderWidth = this.renderWidth * 1.2;  // Might need size adjustment
            let renderHeight = this.renderHeight * 1.2;
            let positionX = this.position.x + (this.isFacingLeft ? this.renderOffset.left.x : this.renderOffset.right.x);
            let positionY = this.position.y + (this.isFacingLeft ? this.renderOffset.left.y : this.renderOffset.right.y);
            
            if (this.isFacingLeft) {
                c.translate(positionX + renderWidth, positionY);
                c.scale(-1, 1);
                c.drawImage(
                    this.currentSprite.image,
                    this.frameIndex * this.frameWidth,
                    0,
                    this.frameWidth,
                    this.frameHeight,
                    0,
                    0,
                    renderWidth,
                    renderHeight
                );
            } else {
                c.drawImage(
                    this.currentSprite.image,
                    this.frameIndex * this.frameWidth,
                    0,
                    this.frameWidth,
                    this.frameHeight,
                    positionX,
                    positionY,
                    renderWidth,
                    renderHeight
                );
            }
            
            c.restore();
            return;
        }
        
        // Save the current context state
        c.save()
        
        // Apply opacity for fading effect
        c.globalAlpha = this.opacity;
        
        // Set facing direction based on movement
        if (this.velocity.x < 0) {
            this.isFacingLeft = true
        } else if (this.velocity.x > 0) {
            this.isFacingLeft = false
        }
        // Only check opponent position when not moving
        else if (this.opponent) {
            this.isFacingLeft = this.position.x > this.opponent.position.x
        }
        
        // Use different offsets based on facing direction
        const offset = this.isFacingLeft ? this.renderOffset.left : this.renderOffset.right
        
        // Adjust render size and position based on state/d/waadwaw
        let renderWidth = this.renderWidth;
        let renderHeight = this.renderHeight;
        let positionX = this.position.x + offset.x;
        let positionY = this.position.y + offset.y;
        
        if (this.state === 'attack2') {
            renderWidth *= 1.2;  // Increase width by 20%
            renderHeight *= 1.2; // Increase height by 20%
            positionX -= 10;     // Adjust X position
            positionY -= 36;     // Adjust Y position for attack2
        } else if (this.state === 'closeAttack') {
            renderWidth *= 1.2;  // Increase width by 20%
            renderHeight *= 1.2; // Increase height by 20%
            positionX -= 10;     // Adjust X position
            positionY -= 31;     // Different Y position for closeAttack
        }
         // test
        // Determine which sprite to draw
        let spriteToDraw = this.currentSprite;
        if (this.isShowingDamageAnimation) {
            spriteToDraw = this.sprites.damage;
        }
        
        if (this.isFacingLeft) {
            c.translate(positionX + renderWidth, positionY)
            c.scale(-1, 1)
            c.drawImage(
                spriteToDraw.image,
                this.frameIndex * this.frameWidth,
                0,
                this.frameWidth,
                this.frameHeight,
                0,
                0,
                renderWidth,
                renderHeight
            )
        } else {
            c.drawImage(
                spriteToDraw.image,
                this.frameIndex * this.frameWidth,
                0,
                this.frameWidth,
                this.frameHeight,
                positionX,
                positionY,
                renderWidth,
                renderHeight
            )
        }
        
        // Restore the context
        c.restore()

        // Draw sprite boundaries (using collision dimensions)
        // c.strokeStyle = 'red';
        // c.lineWidth = 2;
        // c.strokeRect(this.position.x, this.position.y, this.width, this.height);

        // Update frame index and handle run sound
        this.frameTimer += 1;
        if (this.frameTimer > this.frameInterval) {
            this.frameIndex = (this.frameIndex + 1) % this.frameCount;
            this.frameTimer = 0;
            
            // Play run sound based on time interval
            if (this.state === 'run') {
                this.runSoundTimer += 120; // Approximately one frame at 60fps
                if (this.runSoundTimer >= this.runSoundInterval) {
                    runSound.currentTime = 0;
                    runSound.play()
                        .catch(error => console.error('[Audio Debug] Error playing run sound:', error));
                    this.runSoundTimer = 0; // Reset timer
                }
            } else {
                this.runSoundTimer = 0; // Reset timer when not running
            }
        }

        // Draw sparks on top of everything
        this.updateAndDrawSparks();

        c.restore();
    }

    drawHealth() {
        if (this.health) {
            this.health.draw(c)//dwadaw
        }
    }

    takeDamage(damage, hitPosition = null, attackType = null) {
        if (this.isDead) return; // Don't process damage if already dead

        if (this.stance.health <= 0) {
            if (this.health) {
                // Check if updateHealth returns true (indicating death)
                if (this.health.updateHealth(-damage)) {
                    this.triggerDeath();
                    return;
                }
            }
            this.isShowingDamageAnimation = true;
            this.damageAnimationTimer = this.damageAnimationDuration;
            this.startStun();
            this.switchSprite('idle');
        } else {
            const oldStance = this.stance.health;
            this.stance.health -= damage * 0.5;
            
            if (this.stance.health <= 0) {
                this.stance.health = 0;
                this.stance.breakTimer = this.stance.breakDuration;
                this.isShowingDamageAnimation = true;
                this.damageAnimationTimer = this.damageAnimationDuration;
                this.startStun();
                this.switchSprite('idle');
            }
            
            if (this.health) {
                if (this.health.updateHealth(-damage * 0.3)) {
                    this.triggerDeath();
                    return;
                }
            }
        }

        // Add debug for spark creation conditions
        if (hitPosition && attackType !== 'attack3' && attackType !== 'shoot2') {
            const sparkOffsets = {
                left: { x: +40, y: +10 },
                right: { x: -40, y: -10 }
            };
            const offset = this.isFacingLeft ? sparkOffsets.right : sparkOffsets.left;
            const sparkPosition = {
                x: hitPosition.x + offset.x,
                y: hitPosition.y + offset.y
            };
            this.addHitSpark(sparkPosition);
        }
    }

    heal(amount) {
        if (this.health) {
            this.health.updateHealth(amount)
        }
    }

    activateHitbox(attackType) {
        const config = this.hitboxConfigs[attackType];
        
        // If it's a multi-hit attack (like attack2)
        if (config.hits) {
            this.hasDealtDamage = false;  // Reset damage flag for first hit
            this.currentHitIndex = 0;     // Track which hit we're on
            
            config.hits.forEach((hit, index) => {
                setTimeout(() => {
                    this.hitbox.width = config.width;
                    this.hitbox.height = config.height;
                    this.hitbox.active = true;
                    this.hitbox.offset = hit.offset;  // Use the hit-specific offset
                    this.currentHitIndex = index;
                    this.hasDealtDamage = false;  // Reset for each hit

                    // Schedule hitbox to disappear
                    setTimeout(() => {
                        this.hitbox.active = false;
                        this.hitbox.width = 0;
                        this.hitbox.height = 0;
                        this.hitbox.offset = { x: 0, y: 0 };
                    }, hit.duration);
                }, hit.startDelay);
            });
        } else {
            // Original single-hit logic
            setTimeout(() => {
                this.hitbox.width = config.width;
                this.hitbox.height = config.height;
                this.hitbox.active = true;
                this.hitbox.offset = config.offset;

                setTimeout(() => {
                    this.hitbox.active = false;
                    this.hitbox.width = 0;
                    this.hitbox.height = 0;
                    this.hitbox.offset = { x: 0, y: 0 };
                }, config.duration);
            }, config.startDelay);
        }
    }

    drawHitbox() {
        if (this.isAttacking && this.hitbox.active) {
            let hitboxX = this.isFacingLeft
                ? this.position.x - this.hitbox.width - this.hitbox.offset.x
                : this.position.x + this.width + this.hitbox.offset.x
            
            let hitboxY = this.position.y + (this.height - this.hitbox.height) / 2 + this.hitbox.offset.y

            // Remove these lines that draw the hitbox outlines
            // c.strokeStyle = 'rgba(255, 0, 0, 0.7)'
            // c.fillStyle = 'rgba(255, 0, 0, 0.2)'
            // c.lineWidth = 2
            // c.strokeRect(hitboxX, hitboxY, this.hitbox.width, this.hitbox.height)
            // c.fillRect(hitboxX, hitboxY, this.hitbox.width, this.hitbox.height)
        }
    }

    checkHitboxCollision(opponent) {
        if (!this.isAttacking || !this.hitbox.active) {
            return false;
        }

        const hitboxX = this.isFacingLeft
            ? this.position.x - this.hitbox.width - this.hitbox.offset.x
            : this.position.x + this.width + this.hitbox.offset.x
            
        const hitboxY = this.position.y + (this.height - this.hitbox.height) / 2 + this.hitbox.offset.y

        const collision = (
            hitboxX < opponent.position.x + opponent.width &&
            hitboxX + this.hitbox.width > opponent.position.x &&
            hitboxY < opponent.position.y + opponent.height &&
            hitboxY + this.hitbox.height > opponent.position.y
        );

        if (collision) {
            // Calculate hit position at the center of collision area ///dwadawawdwaawdawdwad fqwdqwdwqdqw
            const hitPosition = {
                x: hitboxX + (this.hitbox.width / 2),
                y: hitboxY + (this.hitbox.height / 2)
            };
            
            return hitPosition;  // Return hit position instead of just true
        }

        return false;
    }

    // Add this method to check if movement should be blocked
    isMovementBlocked() {
        if (this.isStunned) {
            // Force idle animation when stunned
            this.switchSprite('idle');
            // Block all movement and actions
            return true;
        }

        return this.state === 'attack4' || 
               this.state === 'attack3' || 
               this.state === 'attack2' || 
               this.state === 'attack1' || 
               this.state === 'closeAttack' ||
               this.isInBfollow2Animation || 
               this.isInSpecialAttack;
    }

    // Modify the update method to check for movement blocking//dwdwwdwa
    update(opponent) {
        // If dead, only update death animation
        if (this.isDead) {
            if (!this.deathAnimationComplete) {
                this.frameTimer++;
                if (this.frameTimer > this.frameInterval) {
                    this.frameTimer = 0;
                    this.frameIndex++;
                    
                    // Check if death animation is complete
                    if (this.frameIndex >= this.frameCount - 1) {
                        console.log('[Death] Death animation complete');
                        this.frameIndex = this.frameCount - 1; // Stay on last frame
                        this.deathAnimationComplete = true;
                    }
                }
                
                // Only draw if animation isn't complete
                this.draw();
            }
            return; // Skip rest of update logic when dead
        }

        // Add this at the start of the update method
        if (this.teleportCooldown > 0) {
            this.teleportCooldown--;
        }
        
        // Update stance meter in health bar
        if (this.health) {
            this.health.setStance(this.stance.health);
        }

        // Handle stance break timer and recovery
        if (this.stance.health < 25) {
            if (this.stance.breakTimer > 0) {
                this.stance.breakTimer--;
            } else {
                const oldHealth = this.stance.health;
                
                // Start fast recovery mode when recovering from 0
                if (oldHealth === 0) {
                    this.stance.isFastRecovering = true;
                }
                
                // Use fast recovery rate if in fast recovery mode
                const rate = this.stance.isFastRecovering ? this.stance.fastRecoveryRate : this.stance.recoveryRate;
                this.stance.health = Math.min(25, this.stance.health + rate);
                
                // Reset fast recovery flag when fully recovered
                if (this.stance.health >= 25) {
                    this.stance.isFastRecovering = false;
                }
            }
        }

        // Add damage animation timer update at the start of the update method
        if (this.isShowingDamageAnimation) {
            this.damageAnimationTimer--;
            if (this.damageAnimationTimer <= 0) {
                this.isShowingDamageAnimation = false;
            }
        }

        // Only log key state changes for attack4
        if (this.state === 'attack4' && this.frameIndex !== this.lastLoggedFrame) {
            console.log(`[Attack4] Frame ${this.frameIndex}/${this.frameCount} (completed: ${this.attack4Completed})`);
            this.lastLoggedFrame = this.frameIndex;
        }

        // Log bfollow3 only on phase changes
        if (this.bfollow3Effect.active && 
            (this.bfollow3Effect.currentFrame !== this.lastBfollow3Frame || 
             this.bfollow3Effect.animationPhase !== this.lastBfollow3Phase)) {
            console.log(`[Bfollow3] Frame ${this.bfollow3Effect.currentFrame} - ${this.bfollow3Effect.animationPhase}`);
            this.lastBfollow3Frame = this.bfollow3Effect.currentFrame;
            this.lastBfollow3Phase = this.bfollow3Effect.animationPhase;
        }

        // Log teleport and fade only on key events
        if (this.teleportStarted && !this.lastTeleportLogged) {
            console.log(`[Teleport] Started - From ${this.position.x} to ${this.targetPosition}`);
            this.lastTeleportLogged = true;
        }

        if (this.blinkCount && this.blinkCount !== this.lastBlinkCount) {
            console.log(`[Fade] Blink ${this.blinkCount}/6`);
            this.lastBlinkCount = this.blinkCount;
        }

        // Log bfollow2 only on frame changes
        if (this.state === 'bfollow2' && this.frameIndex !== this.lastBfollow2Frame) {
            console.log(`[Bfollow2] Frame ${this.frameIndex}/${this.frameCount}`);
            this.lastBfollow2Frame = this.frameIndex;
        }

        // Add debug logging
        if (this.state === 'attack4') {
            console.log('Current state: attack4, frameIndex:', this.frameIndex, 'frameCount:', this.frameCount);
            if (this.frameIndex >= this.frameCount - 1 && !this.attack4Completed) {
                console.log('Completing attack4, triggering bfollow3');//dqwwqwqwf
                this.attack4Completed = true;
                this.isInSpecialAttack = true;
                this.isVisible = false;
                this.triggerBfollow3Effect(opponent);
            }
        } else if (this.state === 'bfollow2') { 
            console.log('Current state: bfollow2', 
                'frameIndex:', this.frameIndex, 
                'hasShot:', this.hasShot, 
                'isInBfollow2Animation:', this.isInBfollow2Animation
            );
            
            if (this.frameIndex >= this.frameCount - 1) {
                console.log('Bfollow2 animation complete');
                this.isInBfollow2Animation = false;
                this.isInSpecialAttack = false;
                this.attack4Completed = false;
                this.hasShot = false;
                
                // Shoot the special projectile before switching to idle
                this.shootSpecialProjectile('shoot2');
                
                this.switchSprite('idle');
            }
        } else if (this.state === 'attack2' || this.state === 'attack1' || 
                   this.state === 'attack3' || this.state === 'closeAttack') {
            if (this.frameIndex >= this.frameCount - 1) {
                this.isAttacking = false;
                if (this.velocity.x !== 0) {
                    this.switchSprite('run');
                } else {
                    this.switchSprite('idle'); // coorect
                }
            }
            // Only check for hits during attack animations
            if (opponent && this.checkHitboxCollision(opponent) && !this.hasDealtDamage) {
                const hitPosition = this.checkHitboxCollision(opponent);
                const damage = this.getDamageForAttack(this.state);
                
                // Add power increase here (except for power-consuming attacks)
                if (this.health && this.state !== 'attack3' && this.state !== 'attack4') {
                    this.health.addPowerOnHit(15);  // Add 15 power on regular hits
                }
                
                opponent.takeDamage(damage, hitPosition, this.state);
                this.hasDealtDamage = true;
            }
        } else if (!this.isGrounded) {
            // Switch to jump animation when in the air
            this.switchSprite('jump')
        } else if (this.velocity.x !== 0) {
            this.switchSprite('run')
        } else {
            this.switchSprite('idle')
        }

        // Only draw if visible
        if (this.isVisible) {
            this.draw();
            this.drawHitbox();
        }

        // Block movement during any attack animation
        if (this.isMovementBlocked()) {
            this.velocity.x = 0;  // Stop horizontal movement
            this.velocity.y = 0;  // Stop vertical movement (including gravity)
        } else {
            // Only update positions if movement isn't blocked
            this.position.x += this.velocity.x;
            this.position.y += this.velocity.y;
            
            // Move the jump sound logic here, before applying gravity
            if (this.velocity.y < 0 && this.isGrounded) {  // Only play when starting to jump from ground
                console.log('[Audio Debug] Playing jump sounds');
                jumpSound.currentTime = 0; // Reset sound to start
                jumpSwooshSound.currentTime = 0;
                Promise.all([
                    jumpSound.play(),
                    jumpSwooshSound.play()
                ]).then(() => {
                    console.log('[Audio Debug] Jump sounds started successfully');
                }).catch(error => console.error('[Audio Debug] Error playing jump sounds:', error));
            }

            // Apply gravity only when not blocked
            if (!this.isGrounded) {
                this.velocity.y += gravity;
            }
        }

        // Reset jump flag
        this.jumpPressed = false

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

        // Update and draw projectiles
        this.projectiles = this.projectiles.filter(projectile => {
            projectile.update(c, canvas);
            
            // Check for hits but don't remove the projectile
            if (opponent && projectile.active && projectile.checkHit(opponent) && !projectile.hasHitTarget) {
                opponent.takeDamage(projectile.damage);
                projectile.hasHitTarget = true;  // Mark that this projectile has already hit
            }
            
            // Only remove if it's off screen
            return projectile.active;//dadwawdaw
        });

        // In attack3 animation, shoot projectile at specific frame
        if (this.state === 'attack3' && this.frameIndex === 2 && !this.hasShot) {
            this.shootProjectile();
            this.hasShot = true;
        } else if (this.state !== 'attack3') {
            this.hasShot = false;
        }

        // Update Bfollow3 effect if active
        if (this.bfollow3Effect.active) {
            this.updateBfollow3Effect(opponent);
        }

        // Store previous position for collision resolution
        const prevX = this.position.x;
        const prevY = this.position.y;

        // Handle collision with opponent
        if (opponent && this.checkCollision(opponent)) {
            // If colliding from above
            if (prevY + this.collisionHeight <= opponent.position.y + opponent.collisionOffset.y + 10) {
                // Force sprite to slip off to the closest side
                if (this.position.x + (this.collisionWidth / 2) > opponent.position.x + (opponent.collisionWidth / 2)) {
                    this.position.x = opponent.position.x + opponent.collisionWidth + opponent.collisionOffset.x;
                } else {
                    this.position.x = opponent.position.x - this.collisionWidth - this.collisionOffset.x;
                }
                this.position.y = opponent.position.y - this.collisionHeight - this.collisionOffset.y;
            } else {
                // Prioritize jump over horizontal movement
                if (this.jumpPressed) {
                    this.position.y = prevY;
                } else {
                    // Horizontal collision resolution
                    if (prevX < opponent.position.x) {
                        this.position.x = opponent.position.x - this.collisionWidth - this.collisionOffset.x;
                    } else {
                        this.position.x = opponent.position.x + opponent.collisionWidth + opponent.collisionOffset.x;
                    }
                }
            }
        }

        // Reset jump flag
        this.jumpPressed = false;

        

        // Update stun timer if stunned
        if (this.isStunned) {
            this.stunTimer -= 16.67; // Approximately 60fps (1000ms / 60)
            if (this.stunTimer <= 0) {
                this.isStunned = false;
                this.stunTimer = 0;
                console.log('[Stun] Stun ended'); ///dwadawdwdawaw f4wf4wgq3g
            }
        }

        // Update teleport cooldowns
        if (this.health) {
            this.health.updateTeleportCooldowns(16.67); // Assuming 60fps (1000ms / 60)
        }
    }

    getDamageForAttack(attackType) {
        switch(attackType) {
            case 'attack1': return 10;
            case 'attack3': return 10;  // Higher damage since it costs power
            case 'attack4': return 40;  // Highest damage since it costs most power
            case 'closeAttack': return 14;
            default: return 10;
        }
    }

    updateFrame() {
        if (this.isFramePaused) return;

        this.frameTimer += this.frameSpeed;
        
        // Get the current frame's interval
        const currentInterval = this.currentSprite.customFrameIntervals?.[this.frameIndex] 
            || this.frameInterval;

        if (this.frameTimer > currentInterval) {
            this.frameIndex = (this.frameIndex + 1) % this.frameCount;
            this.frameTimer = 0;
        }
    }

    // New frame control methods
    pauseAnimation() {
        this.isFramePaused = true;
    }

    resumeAnimation() {
        this.isFramePaused = false;
    }

    setFrame(frameNumber) {
        this.frameIndex = Math.min(Math.max(0, frameNumber), this.frameCount - 1);
    }

    setAnimationSpeed(speed) {
        this.frameSpeed = speed;
    }

    reverseAnimation() {
        this.frameDirection *= -1;
    }

    enablePingPong() {
        this.pingPong = true;
    }

    disablePingPong() {
        this.pingPong = false;
        this.frameDirection = 1;
    }

    // Add new method to shoot projectile
    shootProjectile() {
        const projectilePosition = {
            x: this.isFacingLeft 
                ? this.position.x - 50  // Adjust this value to move left/right
                : this.position.x + this.width + 20,
            y: this.position.y + (this.height * 0.5 -150)  // Changed from 0.5 and removed -150
        };

        const projectile = new Projectile({
            position: projectilePosition,
            isFacingLeft: this.isFacingLeft,
            type: 'attack3'
        });
        
        projectile.hasHitTarget = false;
        this.projectiles.push(projectile);
    }

    shootSpecialProjectile(type) {
        const projectilePosition = {
            x: this.isFacingLeft 
                ? this.position.x - 50  // Adjust this value to move left/right
                : this.position.x + this.width + 20,
            y: this.position.y + (this.height * 0.5 -150)  // Changed from 0.5 and removed -150
        };

        const projectile = new Projectile({
            position: projectilePosition,
            isFacingLeft: this.isFacingLeft,
            type: type
        });

        this.projectiles.push(projectile);
    }

    // Also modify any movement-related methods to check for blocked movement
    moveLeft() {
        if (this.isMovementBlocked()) return;
        this.velocity.x = -5;  // or whatever your movement speed is
        this.isFacingLeft = true;
    }

    moveRight() {
        if (this.isMovementBlocked()) return;
        this.velocity.x = 5;  // or whatever your movement speed is
        this.isFacingLeft = false;
    }

    stopMoving() {
        if (this.isMovementBlocked()) return;
        this.velocity.x = 0;
    }

    startFading(onComplete) {
        if (this.isFading) {
            console.log('Already fading, resetting');
            this.resetOpacity();
        }
        
        this.isFading = true;
        this.blinkCount = 0;
        
        const blinkInterval = setInterval(() => {
            this.opacity = this.opacity === 1.0 ? 0.0 : 1.0;
            this.blinkCount++;
            
            console.log('Blink count:', this.blinkCount);
            
            if (this.blinkCount >= 6) {
                clearInterval(blinkInterval);
                this.resetOpacity();
                if (onComplete) onComplete();
            }
        }, 40);
    }

    resetOpacity() {
        this.opacity = 1.0;
        this.isFading = false;
        this.blinkCount = 0;
    }

    // Call this method when you want to reset the character's visibility
    onTeleportComplete() {
        this.resetOpacity();
        // Other logic after teleportation
    }

    triggerBfollow3Effect(opponent) {
        this.bfollow3Effect.active = true;
        this.bfollow3Effect.frameIndex = 0;
        
        // Set initial position based on sprite's position and facing direction
        const offsetX = this.isFacingLeft ? -this.bfollow3Effect.width : this.width;
        this.bfollow3Effect.position = {
            x: this.position.x + offsetX,
            y: this.position.y + this.height / 2 - this.bfollow3Effect.height / 2
        };
        this.bfollow3Effect.initialPosition = { ...this.bfollow3Effect.position };
    }

    updateBfollow3Effect(opponent) {
        const effect = this.bfollow3Effect;
        
        // Add debug logging
        console.log('Updating bfollow3 effect:', 
            'active:', effect.active,
            'currentFrame:', effect.currentFrame,
            'animationPhase:', effect.animationPhase
        );
        
        if (!effect.active) return; // Early return if not active
        
        effect.frameTimer++;
        
        switch(effect.animationPhase) {
            case 'showing':
                if (effect.frameTimer >= effect.showDuration) {
                    console.log('Switching to pausing phase');
                    effect.isVisible = false;
                    effect.animationPhase = 'pausing';
                    effect.frameTimer = 0;
                }
                break;
                
            case 'pausing':
                if (effect.frameTimer >= effect.pauseDuration) {
                    effect.currentFrame++;
                    console.log('Advancing frame to:', effect.currentFrame);
                    
                    if (effect.currentFrame >= effect.frameCount) {
                        console.log('Bfollow3 effect complete, starting teleport');
                        effect.active = false;
                        this.resetBfollow3Effect();
                        
                        // Change state to teleporting here, before starting teleport
                        this.state = 'teleporting';  // Add this line
                        
                        if (!this.isTeleporting) {
                            this.isTeleporting = true;
                            this.startTeleportSequence();
                        }
                        return;
                    }
                    
                    const moveAmount = effect.moveDistance * effect.currentFrame;
                    effect.position.x = this.isFacingLeft 
                        ? effect.initialPosition.x - moveAmount
                        : effect.initialPosition.x + moveAmount;
                    
                    effect.isVisible = true;
                    effect.animationPhase = 'showing';
                    effect.frameTimer = 0;
                }
                break;
        }
        
        if (effect.isVisible) {
            this.drawBfollow3Effect();
        }
    }

    resetBfollow3Effect() {
        console.log('Resetting bfollow3 effect');
        const effect = this.bfollow3Effect;
        effect.active = false;
        effect.currentFrame = 0;
        effect.frameTimer = 0;
        effect.isVisible = true;
        effect.animationPhase = 'showing';
        effect.position = { ...effect.initialPosition };
    }

    drawBfollow3Effect() {
        const effect = this.bfollow3Effect;
        if (!effect.active || !effect.isVisible) return;
        
        c.save();
        
        const frameWidth = effect.image.width / effect.frameCount;
        
        if (this.isFacingLeft) {
            c.translate(effect.position.x + effect.width, effect.position.y);
            c.scale(-1, 1);
            c.drawImage(
                effect.image,
                effect.currentFrame * frameWidth,
                0,
                frameWidth,
                effect.image.height,
                0,
                0,
                effect.width,
                effect.height
            );
        } else {
            c.drawImage(
                effect.image,
                effect.currentFrame * frameWidth,
                0,
                frameWidth,
                effect.image.height,
                effect.position.x,
                effect.position.y,
                effect.width,
                effect.height
            );
        }
        
        c.restore();
    }

    // Add new method to handle the teleport sequence
    startTeleportSequence() {
        console.log('[Sprite] Starting teleport sequence'); //d/wadwadawd
        
        const teleportDistance = this.isFacingLeft ? -550 : 550;
        const newX = Math.max(0, Math.min(
            canvas.width - this.width,
            this.position.x + teleportDistance
        ));
        
        console.log('[Sprite] Teleport details:', {
            oldPosition: this.position.x,
            newPosition: newX,
            distance: teleportDistance
        });
        
        this.position.x = newX;
        this.isVisible = true;
        
        setTimeout(() => {
            console.log('[Sprite] Starting fade effect');
            this.startFading(() => {
                console.log('[Sprite] Fade complete, transitioning to bfollow2');
                this.isTeleporting = false;
                this.switchSprite('bfollow2');
            });
        }, 5);
    }

    startTeleport() {
        this.teleportStarted = true;
        console.log('[Sprite] Starting teleport sequence');
         
        // Calculate teleport details
        const distance = this.targetPosition - this.position.x;
        console.log('[Sprite] Teleport details:', {
            oldPosition: this.position.x,
            newPosition: this.targetPosition,
            distance: distance
        });

        // Set a temporary state during teleport/fade to prevent attack4 animation
        this.state = 'teleporting';  // Add this line
        
        this.startFadeEffect();
    }

    startFadeEffect() {
        console.log('[Sprite] Starting fade effect');
        this.isVisible = true;
        this.blinkCount = 0;
        
        const blinkInterval = setInterval(() => {
            this.blinkCount++;
            this.isVisible = !this.isVisible;
            
            if (this.blinkCount >= 6) {
                clearInterval(blinkInterval);
                this.isVisible = true;
                console.log('[Sprite] Fade complete, transitioning to bfollow2');
                this.switchSprite('bfollow2');  // This will set the state to bfollow2
            }
        }, 100);
    }

    checkCollision(opponent) {
        return (
            this.position.x + this.collisionOffset.x < opponent.position.x + opponent.collisionOffset.x + opponent.collisionWidth &&
            this.position.x + this.collisionOffset.x + this.collisionWidth > opponent.position.x + opponent.collisionOffset.x &&
            this.position.y + this.collisionOffset.y < opponent.position.y + opponent.collisionOffset.y + opponent.collisionHeight &&
            this.position.y + this.collisionOffset.y + this.collisionHeight > opponent.position.y + opponent.collisionOffset.y
        );
    }

    createSpark(x, y) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 8; // Increased speed for more dramatic effect
        const length = Math.random() * 20 + 15; // Length of the spark line
        
        return {
            x,
            y,
            length,
            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed,
            life: 1.0,
            decay: 0.03 + Math.random() * 0.02,
            rotation: angle, // Use the same angle for rotation
            width: Math.random() * 2 + 1, // Line width
            trail: [],
            maxTrailLength: 4
        };
    }

    addHitSpark(hitPosition) {
        const sparkCount = 8; // Reduced count since lines are more visible
        
        const adjustedPosition = {
            x: hitPosition.x + (this.isFacingLeft ? 20 : -20),
            y: hitPosition.y
        };
        
        // Create initial cross flash
        this.sparks.push({
            x: adjustedPosition.x,
            y: adjustedPosition.y,
            size: 30, // Increased size for more impact
            life: 0.6,
            decay: 0.1,
            isFlash: true
        });
        
        // Create line sparks
        for (let i = 0; i < sparkCount; i++) {
            const spark = this.createSpark(adjustedPosition.x, adjustedPosition.y);
            this.sparks.push(spark);
        }
    }

    updateAndDrawSparks() {
        const initialSparkCount = this.sparks.length;
        
        this.sparks = this.sparks.filter(spark => {
            if (!spark.isFlash) {
                spark.x += spark.speedX;
                spark.y += spark.speedY;
                spark.speedX *= 0.95; // Add some drag
                spark.speedY *= 0.95;
                
                // Update trail
                spark.trail.unshift({ x: spark.x, y: spark.y });
                if (spark.trail.length > spark.maxTrailLength) {
                    spark.trail.pop();
                }
            }
            
            spark.life -= spark.decay;
            
            if (spark.life > 0) {
                c.save();
                
                if (spark.isFlash) {
                    // Initial flash effect
                    c.globalAlpha = spark.life * 0.7;
                    c.strokeStyle = 'white';
                    c.lineWidth = 3;
                    for (let i = 0; i < 4; i++) {
                        const angle = (Math.PI / 2) * i;
                        c.beginPath();
                        c.moveTo(spark.x, spark.y);
                        c.lineTo(
                            spark.x + Math.cos(angle) * spark.size,
                            spark.y + Math.sin(angle) * spark.size
                        );
                        c.stroke();
                    }
                } else {
                    // Draw main spark line
                    c.globalAlpha = spark.life;
                    c.strokeStyle = 'white';
                    c.lineWidth = spark.width;
                    
                    // Draw the main spark
                    c.beginPath();
                    c.moveTo(spark.x, spark.y);
                    c.lineTo(
                        spark.x + Math.cos(spark.rotation) * spark.length,
                        spark.y + Math.sin(spark.rotation) * spark.length
                    );
                    c.stroke();
                    
                    // Draw trail with fading effect
                    spark.trail.forEach((point, index) => {
                        const trailAlpha = (spark.trail.length - index) / spark.trail.length * spark.life * 0.5;
                        c.globalAlpha = trailAlpha;
                        c.lineWidth = spark.width * (1 - index / spark.trail.length);
                        
                        c.beginPath();
                        c.moveTo(point.x, point.y);
                        c.lineTo(
                            point.x + Math.cos(spark.rotation) * (spark.length * (1 - index / spark.trail.length)),
                            point.y + Math.sin(spark.rotation) * (spark.length * (1 - index / spark.trail.length))
                        );
                        c.stroke();
                    });
                }
                
                c.restore();
                return true;
            }
            return false;
        });

        const removedSparks = initialSparkCount - this.sparks.length;
        if (removedSparks > 0) {
            console.log(`[Sparks] ${removedSparks} sparks faded out. ${this.sparks.length} remaining`);
        }
    }

    // Add new method to handle stance break
    breakStance() {
        this.stance.isActive = false;
        this.stance.health = 0;
        this.stance.recoveryTimer = this.stance.recoveryDelay;
        
        // Trigger damage animation when stance breaks
        this.isShowingDamageAnimation = true;
        this.damageAnimationTimer = this.damageAnimationDuration;
    }

    // Add method to start stun
    startStun() {
        this.isStunned = true;
        this.stunTimer = this.stunDuration;
        console.log('[Stun] Started stun for 10 seconds');
    }

    // Add method to handle attack attempts
    canAttack() {
        return !this.isStunned;
    }

    // Add this new method
    backTeleport() {
        // Check if there's an available teleport charge
        if (!this.health || !this.health.useTeleportCharge()) {
            return; // Can't teleport without an available charge
        }

        // Clear any pending audio timeouts
        if (this.pendingAudioTimeouts) {
            this.pendingAudioTimeouts.forEach(timeout => clearTimeout(timeout));
            this.pendingAudioTimeouts = [];
        }

        // Stop all currently playing sound effects
        const soundMap = {
            runSound: runSound,
            jumpSound: jumpSound,
            jumpSwooshSound: jumpSwooshSound,
            attack2Sound: attack2Sound,
            attack1Sound: attack1Sound,
            attack4Sound: attack4Sound,
            swoosh2Sound: swoosh2Sound,
            finalAttackSound: finalAttackSound,
            rangedAttackSound: rangedAttackSound,
            closeAttackSound: closeAttackSound
        };

        // Only stop getssuSound if not in attack3 state
        if (this.state !== 'attack3') {
            soundMap.getssuSound = getssuSound;
        }

        Object.entries(soundMap).forEach(([soundName, sound]) => {
            // Don't stop closeAttackSound if in attack3 state
            if (soundName === 'closeAttackSound' && this.state === 'attack3') {
                return;
            }
            
            sound.pause();
            sound.currentTime = 0;
            sound.onplay = null;
            sound.onended = null;
        });

        // Cancel all animations and special states EXCEPT attack3
        if (this.state !== 'attack3') {
            this.isAttacking = false;
            this.isInSpecialAttack = false;
            this.attack4Completed = false;
            this.hasShot = false;
            this.isInBfollow2Animation = false;
            this.bfollow3Effect.active = false;
            this.frameIndex = 0;
            
            // Force state change without going through normal switchSprite checks
            this.state = 'idle';
            this.currentSprite = this.sprites.idle;
            this.frameCount = this.sprites.idle.frameCount;
            this.frameWidth = this.currentSprite.image.width / this.frameCount;
            this.frameHeight = this.currentSprite.image.height;
            this.frameInterval = this.currentSprite.frameInterval;

            // Clear projectiles only if not in attack3
            this.projectiles = [];
            this.sparks = [];
            
            // Force disable hitboxes
            this.hitbox.active = false;
            this.hitbox.width = 0;
            this.hitbox.height = 0;
        }

        // Play escape sound
        escapeSound.currentTime = 0;
        escapeSound.play();

        this.isBackTeleporting = true;
        
        // Teleport logic
        const teleportDistance = this.isFacingLeft ? 300 : -300;
        const newX = this.position.x + teleportDistance;
        const boundedX = Math.max(0, Math.min(canvas.width - this.width, newX));
        
        let preBlinkCount = 0;
        const preBlinkInterval = setInterval(() => {
            this.isVisible = !this.isVisible;
            preBlinkCount++;
            
            if (preBlinkCount >= 3) {
                clearInterval(preBlinkInterval);
                this.position.x = boundedX;
                this.teleportCooldown = this.teleportCooldownDuration;
                
                let postBlinkCount = 0;
                const postBlinkInterval = setInterval(() => {
                    this.isVisible = !this.isVisible;
                    postBlinkCount++;
                    
                    if (postBlinkCount >= 2) {  
                        clearInterval(postBlinkInterval);
                        this.isVisible = true;
                        this.isBackTeleporting = false;
                    }
                }, 20);
            }
        }, 25);
    }

    // Add new method to handle death
    triggerDeath() {
        console.log('[Death] Character died, starting death animation');
        
        // Clear all existing states and animations
        this.isDead = true;
        this.isAttacking = false;
        this.isInSpecialAttack = false;
        this.isBackTeleporting = false;
        this.isStunned = false;
        this.velocity.x = 0;
        this.velocity.y = 0;
        
        // Clear any ongoing effects
        this.bfollow3Effect.active = false;
        this.isInBfollow2Animation = false;
        this.projectiles = [];
        
        // Stop the running sound effect
        runSound.pause();
        runSound.currentTime = 0;

        // Switch to death animation
        this.state = 'death';
        this.currentSprite = this.sprites.death;
        this.frameIndex = 0;
        this.frameCount = this.sprites.death.frameCount;
        this.frameWidth = this.currentSprite.image.width / this.frameCount;
        this.frameHeight = this.currentSprite.image.height;
        this.frameInterval = this.currentSprite.frameInterval;
    }

    // Add the cleanup method
    cleanup() {
        console.log('[Debug] Cleaning up sprite resources');
        // Add any necessary cleanup logic here
        // For example, removing event listeners or stopping animations
    }
}

export default AlexSprite  //dwfefewewregergherhetrbtrghtrbrunivieruvnuervdwdwadfefewdwwdwadwadawd