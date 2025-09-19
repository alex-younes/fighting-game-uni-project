import { c, canvas, gravity } from '../utils/constants.js'
import CharacterHealth from '../components/CharacterHealth.js'
import Projectile from './SarahProjectile.js'
import GroundBreakEffect from '../effects/GroundBreakEffect.js'; //da

// Load the sprite sheets
const idleImage = new Image();
idleImage.src = './assets/Sarah/idle.png';
const runImage = new Image();
runImage.src = './assets/Sarah/Run.png';
const attack2Image = new Image();
attack2Image.src = './assets/Sarah/attack2.png';
const attack1Image = new Image();
attack1Image.src = './assets/Sarah/attack1.png'; 
const attack3Image = new Image();
attack3Image.src = './assets/Sarah/attack3.png';
const jumpImage = new Image();
jumpImage.src = './assets/Sarah/jump.png';
const attack4Image = new Image();
attack4Image.src = './assets/Sarah/bankaiOne.png';
const bfollow2Image = new Image();
bfollow2Image.src = './assets/Sarah/Bfollow2.png';
const closeAttackImage = new Image();
closeAttackImage.src = './assets/Sarah/closeAttack.png';
const damageImage = new Image();
damageImage.src = './assets/Sarah/DAMAGE.png';
const deathImage = new Image();
deathImage.src = './assets/Sarah/Death.png';
const specialAttackImage = new Image();
specialAttackImage.src = './assets/Sarah/SpecialAttack.png';
const bankaiTwoImage = new Image();
bankaiTwoImage.src = './assets/Sarah/bankaiTwo.png';

// Load sound effects
const runSound = new Audio('./assets/ritaSoundFX/running.mp3');
const jumpSound = new Audio('./assets/ritaSoundFX/jump.mp3');
const jumpSwooshSound = new Audio('./assets/commonSoundFX/jumpSwooch.mp3');
const attack2Sound = new Audio('./assets/ritaSoundFX/attack2.mp3');
const attack1Sound = new Audio('./assets/ritaSoundFX/attack1.mp3');
const closeAttackSound = new Audio('./assets/ritaSoundFX/closeAttack.mp3');
const attack4Sound = new Audio('./assets/ritaSoundFX/bkai.mp3');
const swoosh2Sound = new Audio('./assets/ritaSoundFX/swoosh2.mp3');
const finalAttackSound = new Audio('./assets/ritaSoundFX/finalattack.mp3');
const rangedAttackSound = new Audio('./assets/ritaSoundFX/rangedattack.mp3');
const attack3Sound = new Audio('./assets/ritaSoundFX/attack3.mp3');
const escapeSound = new Audio('./assets/commonSoundFX/escape.mp3');
const specialSound = new Audio('./assets/ritaSoundFX/special.mp3');

// Set volumes for all sound effects dwadawdwadawdwadawdwadwadaw dawdeffefefes
jumpSound.volume = 0.03;
jumpSwooshSound.volume = 0.4;
attack1Sound.volume = 0.4;
attack2Sound.volume = 0.4;
closeAttackSound.volume = 0.4;
runSound.volume = 0.6;
attack4Sound.volume = 0.7;
swoosh2Sound.volume = 0.4;
finalAttackSound.volume = 0.2;
rangedAttackSound.volume = 0.5;
attack3Sound.volume = 0.3; ///dwadawdawdawdwadawdw

class SarahSprite {
    constructor({
        position,
        color = 'red',
        width = 100,
        height = 200,
        isPlayer = false,
        playerSide = 'left',
        bfollow2SummonOffset = { x: 100, y: -40 },
    }) {
        // Basic properties
        this.position = position
        this.velocity = {
            x: 0,
            y: 0
        }
        this.width = width
        this.height = height
        this.color = color
        this.jumpPressed = false
        this.isGrounded = false

        // These dimensions will be used for collision detection
        this.width = width
        this.height = height
        
        // These dimensions will be used for rendering the sprite
        this.renderWidth = 130
        this.renderHeight = 180
        // Offset for rendering the sprite relative to the collision box
        this.renderOffset = {
            right: {
                x: -15,  // Offset when facing right
                y: 5
            },
            left: {
                x: -13,  // Offset when facing left (adjust this value)
                y: 5
            }
        }

        // Adjust sprite position
        this.position.y = canvas.height - this.renderHeight - 400; // Place sprite 20 pixels above the bottom of the canvas

        // Animation states
        this.state = 'idle' // Current animation state
        this.sprites = {
            idle: {
                image: idleImage,
                frameCount: 6,
                frameInterval: 18
            },
            run: {
                image: runImage,
                frameCount: 11, // Adjust based on your running sprite sheet
                frameInterval: 3
            },
            attack2: {
                image: attack2Image,
                frameCount: 6,  // Adjust based on your attack sprite sheet
                frameInterval: 7
            },
            attack1: {
                image: attack1Image,
                frameCount: 6,  // Adjust this based on your attack1 sprite sheet
                frameInterval: 3 //dawdawdwadby7ycuwb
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
                    7   // Frame 4 -> 0: twice as fast (if looping)//hrh6h6h65ddadwawafewfwedwdawd
                ]
            },
            jump: {
                image: jumpImage,
                frameCount: 6,  // Adjust based on your jump sprite sheet
                frameInterval: 24
            },
            attack4: {
                image: attack4Image,
                frameCount: 11,  // 6 frames as requested
                frameInterval: 8  // Adjust this for attack speed edfefew
            },
            bfollow2: {
                image: bfollow2Image,
                frameCount: 5,  // Adjust based on your sprite sheet
                frameInterval: 6
            },
            closeAttack: {
                image: closeAttackImage,
                frameCount: 6,  // 11 frames as specified
                frameInterval: 5  // Adjust this for desired animation speed
            },
            damage: {
                image: damageImage,
                frameCount: 5,  // Single frame
                frameInterval: 9  // How long to show the damage frame/dwadawdwadawdawdawawddwadwa
            },
            death: {
                image: deathImage,
                frameCount: 8,     // Total of 8 frames
                frameInterval: 8,  // Adjust speed as needed
                loopStart: 4,     // Start loop from frame 4
                loopEnd: 7        // End loop at frame 7 (8th frame)
            },
            specialAttack: {
                image: specialAttackImage,
                frameCount: 6,
                frameInterval: 6
            },
            bankaiTwo: {
                image: bankaiTwoImage,
                frameCount: 11,
                frameInterval: 8
            }
        }

        // Initialize with idle animation properties
        this.currentSprite = this.sprites.idle
        this.frameIndex = 0;
        this.frameCount = this.currentSprite.frameCount;
        this.frameWidth = this.currentSprite.image.width / this.frameCount;
        this.frameHeight = this.currentSprite.image.height;
        this.frameTimer = 0;
        this.frameInterval = this.currentSprite.frameInterval;

        // Initialize stance first                             dfff
        this.stance = {
            health: 7,
            isActive: true,
            recoveryTimer: 0,
            recoveryDelay: 2000,
            recoveryRate: 0.01,
            breakTimer: 0,
            breakDuration: 100,
            fastRecoveryRate: 0.9,
            isFastRecovering: false
        };

        // Then initialize health with stance wdadwadawdwadwawdw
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
        
        this.hitboxConfigs = {
            attack1: {
                width: 70,
                height: 90,
                startDelay: 100,
                duration: 150,
                offset: {
                    left: {  // Offset when facing left
                        x: 35,
                        y: -20
                    },
                    right: { // Offset when facing right
                        x: 135,
                        y: -20
                    } 
                }// tzakar tzakar tzakar 
            },
            attack2: {
                width: 152,
                height: 50,
                hits: [
                    {
                        startDelay: 210,
                        duration: 100,
                        damage: 8,
                        offset: {
                            left: {  // Offset when facing left
                                x: 6,
                                y: 20
                            },
                            right: { // Offset when facing right
                                x: 130,
                                y: 20
                            } 
                        }
                    },
                    {
                        startDelay: 350,
                        duration: 100,
                        damage: 7,
                        offset: {
                            left: {  // Offset when facing left
                                x: 6,
                                y: 20
                            },
                            right: { // Offset when facing right
                                x: 130,
                                y: 20
                            } 
                        }
                    }
                ]
            },
            attack3: {
                width: 145,
                height: 50,
                startDelay: 100,
                duration: 300,
                offset: {
                    left: {  // Offset when facing left
                        x: 6,
                        y: 20
                    },
                    right: { // Offset when facing right
                        x: 130,
                        y: 20
                    } 
                }
            },
            attack4: {
                width: 70,
                height: 60,
                startDelay: 300,
                duration: 200,
                offset: {
                    left: {  // Offset when facing left
                        x: 180,
                        y: 0
                    },
                    right: { // Offset when facing right
                        x: 180,
                        y: 0
                    }
                }
            },

            bankaiTwo: {
                width: 70,        // Adjust width based on your needs
                height: 60,       // Adjust height based on your needs
                startDelay: 300,   // Delay before hitbox becomes active
                duration: 300,     // How long the hitbox stays active
                damage: 200,        // Damage dealt by this attack
                offset: {
                    left: {        // Offset when facing left
                        x: 40,
                        y: 20
                    },
                    right: {       // Offset when facing right
                        x: 140,
                        y: 20
                    }
                }
            },

            closeAttack: {
                width: 100,
                height: 200,
                startDelay: 100,
                duration: 200,
                offset: {
                    left: {  // Offset when facing left
                        x: 30,
                        y: -20
                    },
                    right: { // Offset when facing right
                        x: 150,
                        y: -20
                    } 
                }
            },
            specialAttack: {
                width: 400,
                height: 400,
                duration: 400,    // How long the hitbox stays active
                startDelay: 100,  // Delay before hitbox becomes active
                damage: 100,       // Damage dealt by this attack
                offset: {
                    left: {  // Offset when facing left
                        x: -30,
                        y: 50
                    },
                    right: { // Offset when facing right
                        x: 50,
                        y: 50
                    }
                }
            }
        }
        //dwadawdwadawawdawdwadwdawdawawawaawdwa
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
        this.runSoundInterval = 300; // Adjust this value to control how often the sound plays

        // Add death-related properties
        this.isDead = false;
        this.deathAnimationComplete = false;

        this.bfollow2Dimensions = {
            width: 250,
            height: 250
        };
        this.bfollow2SummonOffset = bfollow2SummonOffset;
        this.bfollow2Active = false;
        this.bfollow2Frame = 0;
        this.bfollow2Timer = 0;

        this.specialAttackDimensions = {
            width: 300,
            height: 300
        };
        this.specialAttackSummonOffset = {
            x:  120,
            y: -80
        };
        this.specialAttackActive = false;
        this.specialAttackFrame = 0;
        this.specialAttackTimer = 0;

        // Add ground break effect array
        this.groundBreakEffects = [];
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
             (this.state === 'bankaiTwo' && this.isInBankaiTwo)) && 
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
            attack3Sound.currentTime = 0;
            Promise.all([
                closeAttackSound.play(),
                attack3Sound.play()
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

        if (state === 'bankaiTwo') {
            // Play special sound when switching to bankaiTwo state
            specialSound.currentTime = 0;
            specialSound.play()
                .catch(error => console.error('[Audio Debug] Error playing special sound:', error));
        }
    }

    draw() {
        if (!this.isVisible && !this.isDead) return;
        
        // Save the current context state
        c.save();
        
        // Only draw shadow when the sprite is on the ground AND not dead
        if (this.isGrounded && !this.isDead) {
            const centerX = this.position.x + this.width / 2;
            const centerY = this.position.y + this.height - 15;

            // Create radial gradient
            const gradient = c.createRadialGradient(
                centerX, centerY, 0,           // Inner circle (center)
                centerX, centerY, this.width/1.2  // Outer circle (radius)
            );

            // Add color stops
            gradient.addColorStop(0, 'rgba(0, 0, 0, 0.16)');    // Center of shadow
            gradient.addColorStop(0.6, 'rgba(0, 0, 0.1, 0.001)');   // Middle of shadow
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');       // Edge of shadow

            c.fillStyle = gradient;
            c.beginPath();
            c.ellipse(
                centerX,
                centerY,
                this.width / 2, // Width of shadow
                40, // Height of shadow
                20,
                0,
                Math.PI * 2
            );
            c.fill();
        }
        
        // Special handling for death animation
        if (this.isDead) {
            c.save();
            
            // Adjust these values to change death animation size and position
            let renderWidth = this.renderWidth * 0.9;    // Increase/decrease size multiplier (currently 1.2)
            let renderHeight = this.renderHeight * 0.8;  // Increase/decrease size multiplier (currently 1.2)
            let positionX = this.position.x + (this.isFacingLeft ? -60 : -40); // Adjust X offset
            let positionY = this.position.y - -50;  // Adjust Y offset (negative moves up, positive moves down)
            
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
        let positionX = this.position.x + offset.x; ///dwadawdwadawdawawwawddewf
        let positionY = this.position.y + offset.y;
        
        switch (this.state) {
            case 'attack1':
                if (this.isFacingLeft) {
                    renderWidth *= 2;   // Different width when facing left
                    renderHeight *= 1.1;  // Different height when facing left
                    positionX -= 160;     // Left-facing X offset
                    positionY -= 15;      // Same Y offset as right
                } else {
                    renderWidth *= 2;   // Original right-facing width
                    renderHeight *= 1.1;  // Original right-facing height
                    positionX -= -40;     // Original right-facing X offset
                    positionY -= 15;      // Right-facing Y offset
                }
                break;
            case 'attack2':
                if (this.isFacingLeft) {
                    renderWidth *= 2;   // Different width when facing left
                    renderHeight *= 1.4;  // Different height when facing left
                    positionX -= 100;      // Left-facing X offset
                    positionY -= 80;      // Same Y offset as right
                } else {
                    renderWidth *= 2;   // Original right-facing width
                    renderHeight *= 1.4;  // Original right-facing height
                    positionX -= -40;     // Original right-facing X offset
                    positionY -= 80;      // Right-facing Y offset
                }
                break;
            case 'attack3':
                if (this.isFacingLeft) {
                    renderWidth *= 2;   // Different width when facing left
                    renderHeight *= 1.0;  // Different height when facing left
                    positionX -= 200;     // Left-facing X offset
                    positionY -= 5;     // Same Y offset as right
                } else {
                    renderWidth *= 2;   // Original right-facing width
                    renderHeight *= 1.0;  // Original right-facing height
                    positionX -= -60;     // Original right-facing X offset
                    positionY -= 5;     // Right-facing Y offset
                }
                break;
            case 'attack4':
                if (this.isFacingLeft) {
                    renderWidth *= 1.6;  // Different width when facing left
                    renderHeight *= 1.12; // Different height when facing left
                    positionX -= 15;      // Left-facing X offset
                    positionY -= 15;      // Same Y offset as right
                } else {
                    renderWidth *= 1.6;  // Original right-facing width
                    renderHeight *= 1.12; // Original right-facing height
                    positionX -= 12;      // Original right-facing X offset
                    positionY -= 15;      // Right-facing Y offset
                }
                break;
            case 'closeAttack':
                if (this.isFacingLeft) {
                    renderWidth *= 2;   // Different width when facing left
                    renderHeight *= 1.2;  // Different height when facing left
                    positionX -= 160;     // Left-facing X offset
                    positionY -= 40;      // Same Y offset as right
                } else {
                    renderWidth *= 2;   // Original right-facing width
                    renderHeight *= 1.2;  // Original right-facing height
                    positionX -= -30;     // Original right-facing X offset
                    positionY -= 40;      // Right-facing Y offset
                }
                break;


                case 'bankaiTwo':
                    if (this.isFacingLeft) {
                        renderWidth *= 1.25;  // Different width when facing left
                        renderHeight *= 0.8; // Different height when facing left
                        positionX -= -120;      // Left-facing X offset
                        positionY -= -55;      // Same Y offset as right
                    } else {
                        renderWidth *= 1.24;  // Original right-facing width
                        renderHeight *= 0.8; // Original right-facing height
                        positionX -= -10;      // Original right-facing X offset
                        positionY -= -55;      // Right-facing Y offset
                    }

            case 'specialAttack':
                if (this.isFacingLeft) {
                    renderWidth *= 1.3;   // Different width when facing left
                    renderHeight *= 1.4;  // Different height when facing left
                    positionX -= 140;     // Left-facing X offset
                    positionY -= 63;      // Same Y offset as right
                } else {
                    renderWidth *= 1.3;   // Original right-facing width
                    renderHeight *= 1.4;  // Original right-facing height
                    positionX -= 15;      // Original right-facing X offset
                    positionY -= 63;      // Right-facing Y offset
                }
                break;
            case 'rangedAttack':
                if (this.isFacingLeft) {
                    renderWidth *= 1.1;   // Different width when facing left
                    renderHeight *= 1.1;  // Different height when facing left
                    positionX -= 125;     // Left-facing X offset
                    positionY -= 20;      // Same Y offset as right
                } else {
                    renderWidth *= 1.1;   // Original right-facing width
                    renderHeight *= 1.1;  // Original right-facing height
                    positionX -= 5;       // Original right-facing X offset
                    positionY -= 20;      // Right-facing Y offset
                }
                break;
            case 'damage':
                if (this.isFacingLeft) {
                    renderWidth *= 1.2;   // Consistent width scaling
                    renderHeight *= 1.0;  // Keep original height
                    positionX -= 80;      // Adjust left position to prevent cutoff
                    positionY -= 0;       // Maintain vertical position
                } else {
                    renderWidth *= 1.2;   // Same width scaling for consistency
                    renderHeight *= 1.0;  // Keep original height
                    positionX -= -20;     // Adjust right position
                    positionY -= 0;       // Maintain vertical position
                }
                break;
            default:
                // No scaling for other animations
                break;
        }
        
        // Determine which sprite to draw
        let spriteToDraw = this.currentSprite;
        if (this.isShowingDamageAnimation) {
            spriteToDraw = this.sprites.damage;
            // Ensure we're using damage state dimensions
            this.state = 'damage';
        } else if (this.damageAnimationTimer <= 0) {
            // When damage animation ends, properly reset the state
            if (this.state === 'damage') {
                this.state = 'idle';
            }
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

        // Update frame index and handle run sound
        this.frameTimer += 1;
        if (this.frameTimer > this.frameInterval) {
            this.frameIndex = (this.frameIndex + 1) % this.frameCount;
            this.frameTimer = 0;
            
            // Play run sound based on time interval
            if (this.state === 'run') {
                this.runSoundTimer += 60; // Approximately one frame at 60fps ///dwadaww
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

        // Draw hitbox for debugging (remove these lines)
        if (this.hitbox.active) {
            // Remove these lines
            // c.strokeStyle = 'red'  // Make hitbox red
            // c.lineWidth = 2
            // c.fillStyle = 'rgba(255, 0, 0, 0.2)'  // Semi-transparent red fill
            
            const hitboxX = this.position.x + (this.isFacingLeft ? -this.hitbox.offset.x - this.hitbox.width : this.hitbox.offset.x)
            const hitboxY = this.position.y + this.hitbox.offset.y

            // Remove these drawing calls
            // c.fillRect(
            //     hitboxX,
            //     hitboxY,
            //     this.hitbox.width,
            //     this.hitbox.height
            // )
            // c.strokeRect(
            //     hitboxX,
            //     hitboxY,
            //     this.hitbox.width,
            //     this.hitbox.height
            // )
        }

        // Draw the character's bfollow2 animation
        if (this.state === 'bfollow2') {
            c.drawImage(
                this.currentSprite.image,
                this.frameIndex * this.frameWidth,
                0,
                this.frameWidth,
                this.frameHeight,
                this.position.x + (this.isFacingLeft ? this.renderOffset.left.x : this.renderOffset.right.x),
                this.position.y + this.renderOffset.right.y,
                this.renderWidth,
                this.renderHeight
            );
        }

        // Draw the bfollow2 summon separately
        if (this.bfollow2Active) {
            const bfollow2Sprite = this.sprites.bfollow2;
            const frameWidth = bfollow2Sprite.image.width / bfollow2Sprite.frameCount;
            
            const bfollow2PositionX = this.isFacingLeft ? 
            this.position.x - this.bfollow2SummonOffset.x - 180 : 
                this.position.x + this.bfollow2SummonOffset.x;
            const bfollow2PositionY = this.position.y + this.bfollow2SummonOffset.y;

            c.save(); // Save the current context state

            if (this.isFacingLeft) {
                // Flip the context horizontally for left-facing animation
                c.scale(-1, 1);
                c.drawImage(
                    bfollow2Sprite.image,
                    this.bfollow2Frame * frameWidth,
                    0,
                    frameWidth,
                    bfollow2Sprite.image.height,
                    -bfollow2PositionX - this.bfollow2Dimensions.width, // Negative X position when flipped
                    bfollow2PositionY,
                    this.bfollow2Dimensions.width,
                    this.bfollow2Dimensions.height
                );
            } else {
                // Normal right-facing drawing
                c.drawImage(
                    bfollow2Sprite.image,
                    this.bfollow2Frame * frameWidth,
                    0,
                    frameWidth,
                    bfollow2Sprite.image.height,
                    bfollow2PositionX,
                    bfollow2PositionY,
                    this.bfollow2Dimensions.width,
                    this.bfollow2Dimensions.height
                );
            }

            c.restore(); // Restore the context state
        }

        // Draw the special attack summon separately
        if (this.specialAttackActive) {
            const specialAttackSprite = this.sprites.specialAttack;
            const frameWidth = specialAttackSprite.image.width / specialAttackSprite.frameCount;
            
            const specialAttackPositionX = this.isFacingLeft ? 
            this.position.x - this.specialAttackSummonOffset.x - 200 :  // Changed from -this.specialAttackDimensions.width to -400
            this.position.x + this.specialAttackSummonOffset.x;
            const specialAttackPositionY = this.position.y + this.specialAttackSummonOffset.y;

            c.save(); // Save the current context state

            if (this.isFacingLeft) { //fixed    
                // Flip the context horizontally for left-facing animation
                c.scale(-1, 1);
                c.drawImage(
                    specialAttackSprite.image,
                    this.specialAttackFrame * frameWidth,
                    0,
                    frameWidth,
                    specialAttackSprite.image.height,
                    -specialAttackPositionX - this.specialAttackDimensions.width, // Negative X position when flipped
                    specialAttackPositionY,
                    this.specialAttackDimensions.width,
                    this.specialAttackDimensions.height
                );
            } else {
                // Normal right-facing drawing
                c.drawImage(
                    specialAttackSprite.image,
                    this.specialAttackFrame * frameWidth,
                    0,
                    frameWidth,
                    specialAttackSprite.image.height,
                    specialAttackPositionX,
                    specialAttackPositionY,
                    this.specialAttackDimensions.width,
                    this.specialAttackDimensions.height
                );
            }

            c.restore(); // Restore the context state
        }

        // Draw ground break effects
        this.groundBreakEffects = this.groundBreakEffects.filter(effect => {
            effect.update();
            effect.draw(c);
            return effect.isActive;
        });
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
        
        // Add ground break effect for special attack with 1 second delay
        if (attackType === 'specialAttack') {
            setTimeout(() => {
                this.createGroundBreakEffect();
            }, 100); // 
        }
        
        // If it's a multi-hit attack (like attack2)
        if (config.hits) {
            this.hasDealtDamage = false;
            this.currentHitIndex = 0;
            
            config.hits.forEach((hit, index) => {
                setTimeout(() => {
                    this.hitbox.width = config.width;
                    this.hitbox.height = config.height;
                    this.hitbox.active = true;
                    // Use direction-specific offset
                    this.hitbox.offset = this.isFacingLeft ? 
                        hit.offset.left : 
                        hit.offset.right;
                    this.currentHitIndex = index;
                    this.hasDealtDamage = false;

                    setTimeout(() => {
                        this.hitbox.active = false;
                        this.hitbox.width = 0;
                        this.hitbox.height = 0;
                        this.hitbox.offset = { x: 0, y: 0 };
                    }, hit.duration);
                }, hit.startDelay);
            });
        } else {
            // Single-hit logic
            setTimeout(() => {
                this.hitbox.width = config.width;
                this.hitbox.height = config.height;
                this.hitbox.active = true;
                // Use direction-specific offset
                this.hitbox.offset = this.isFacingLeft ? 
                    config.offset.left : 
                    config.offset.right;

                setTimeout(() => {
                    this.hitbox.active = false;
                    this.hitbox.width = 0;
                    this.hitbox.height = 0;
                    this.hitbox.offset = { x: 0, y: 0 };
                }, config.duration);
            }, config.startDelay);
        }
    }

    getHitboxPosition() {
        // Calculate hitbox position consistently
        const hitboxX = this.isFacingLeft
            ? this.position.x - this.hitbox.width - this.hitbox.offset.x
            : this.position.x + this.hitbox.offset.x;
        
        const hitboxY = this.position.y + this.hitbox.offset.y;

        return { x: hitboxX, y: hitboxY };
    }

    drawHitbox() {
        if (this.isAttacking && this.hitbox.active) {
            let hitboxX = this.isFacingLeft
                ? this.position.x - this.hitbox.width - this.hitbox.offset.x
                : this.position.x + this.width + this.hitbox.offset.x
            
            let hitboxY = this.position.y + (this.height - this.hitbox.height) / 2 + this.hitbox.offset.y
            
            // Remove these lines that draw the red hitbox
            // c.strokeStyle = 'rgba(255, 0, 0, 0.7)'
            // c.fillStyle = 'rgba(255, 0, 0, 0.2)'
            // c.lineWidth = 2
            // c.strokeRect(hitboxX, hitboxY, this.hitbox.width, this.hitbox.height)
            // c.fillRect(hitboxX, hitboxY, this.hitbox.width, this.hitbox.height)
        }
    }

    checkHitboxCollision(opponent) {
        if (!this.isAttacking || !this.hitbox.active) {
            console.log('[Collision Check] No check performed:', {
                reason: !this.isAttacking ? 'Not attacking' : 'Hitbox inactive',
                attackState: this.state
            });
            return false;
        }

        const { x: hitboxX, y: hitboxY } = this.getHitboxPosition();

        // Log hitbox and opponent positions
        console.log('[Collision Check] Positions:', {
            hitbox: {
                x: hitboxX,
                y: hitboxY,
                width: this.hitbox.width,
                height: this.hitbox.height
            },
            opponent: {
                x: opponent.position.x,
                y: opponent.position.y,
                width: opponent.width,
                height: opponent.height
            }
        });

        const collision = (
            hitboxX < opponent.position.x + opponent.width &&
            hitboxX + this.hitbox.width > opponent.position.x &&
            hitboxY < opponent.position.y + opponent.height &&
            hitboxY + this.hitbox.height > opponent.position.y
        );

        console.log('[Collision Check] Result:', {
            collision,
            state: this.state,
            hasDealtDamage: this.hasDealtDamage
        });

        if (collision) {
            const hitPosition = {
                x: hitboxX + (this.hitbox.width / 2),
                y: hitboxY + (this.hitbox.height / 2)
            };
            return hitPosition;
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
            this.frameTimer++;
            if (this.frameTimer > this.frameInterval) {
                this.frameTimer = 0;
                
                // Handle death animation looping
                if (this.frameIndex >= this.frameCount - 1) {
                    // When we reach the end of the first complete animation
                    this.frameIndex = this.sprites.death.loopStart; // Go back to frame 4
                } else if (this.frameIndex >= this.sprites.death.loopStart) {
                    // If we're in frames 4-7, loop normally
                    if (this.frameIndex >= this.sprites.death.loopEnd) {
                        this.frameIndex = this.sprites.death.loopStart;
                    } else {
                        this.frameIndex++;
                    }
                } else {
                    // Progress through frames 0-3 first time
                    this.frameIndex++;
                }
            }
            
            // Always draw when dead, don't check deathAnimationComplete
            this.draw();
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

        // Log bfollow2 only on frame changes
        if (this.state === 'bfollow2' && this.frameIndex !== this.lastBfollow2Frame) {
            console.log(`[Bfollow2] Frame ${this.frameIndex}/${this.frameCount}`);
            this.lastBfollow2Frame = this.frameIndex;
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

        // Add debug logging
        if (this.state === 'attack4') {
            console.log('Current state: attack4, frameIndex:', this.frameIndex, 'frameCount:', this.frameCount);
            if (this.frameIndex >= this.frameCount - 1 && !this.attack4Completed) {
                console.log('Completing attack4, transitioning to bfollow2');
                this.attack4Completed = true;
                this.isInSpecialAttack = true;
                this.isInBfollow2Animation = true;
                this.switchSprite('bfollow2');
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
                   this.state === 'attack3' || this.state === 'attack4' || 
                   this.state === 'closeAttack') {
            if (this.frameIndex >= this.frameCount - 1) {
                this.isAttacking = false;
                if (this.velocity.x !== 0) {
                    this.switchSprite('run');
                } else {
                    this.switchSprite('idle');
                }
            }
            // Only check for hits during attack animations
            if (opponent && this.checkHitboxCollision(opponent) && !this.hasDealtDamage) {
                const hitPosition = this.checkHitboxCollision(opponent);
                const damage = this.getDamageForAttack(this.state);
                
                // Add power increase for all hits (no exceptions for Rita)
                if (this.health) {
                    this.health.addPowerOnHit(10);  // Add 10 power on all hits for Rita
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
                jumpSound.currentTime = 0; // Reset sound to start //d/wadaw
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

        // Handle attack4 completion and bfollow2 summon
        if (this.state === 'attack4') {
            if (this.frameIndex >= this.frameCount - 1 && !this.attack4Completed) {
                console.log('Completing attack4, transitioning to idle and spawning bfollow2');
                this.attack4Completed = true;
                
                // Switch character back to idle
                this.switchSprite('idle');
                
                // Start bfollow2 summon animation separately
                this.bfollow2Active = true;
                this.bfollow2Frame = 0;
                this.bfollow2Timer = 0;
            }
        }

        // Handle bfollow2 animation separately
        if (this.bfollow2Active) {
            this.bfollow2Timer++;
            if (this.bfollow2Timer > this.sprites.bfollow2.frameInterval) {
                this.bfollow2Frame++;
                this.bfollow2Timer = 0;
                
                if (this.bfollow2Frame >= this.sprites.bfollow2.frameCount) {
                    console.log('Bfollow2 animation complete');
                    this.bfollow2Active = false;
                    this.isInSpecialAttack = false;
                    this.attack4Completed = false;
                    
                    // Shoot the special projectile if needed
                    this.shootSpecialProjectile('shoot2');
                }
            }
        }

        // Handle special attack animation separately
        if (this.specialAttackActive) {
            this.specialAttackTimer++;
            if (this.specialAttackTimer > this.sprites.specialAttack.frameInterval) {
                this.specialAttackFrame++;
                this.specialAttackTimer = 0;
                
                if (this.specialAttackFrame >= this.sprites.specialAttack.frameCount) {
                    console.log('Special attack animation complete');
                    this.specialAttackActive = false;
                    this.isInSpecialAttack = false;
                    
                    // Add any additional effects when the animation completes
                    // Similar to how bfollow2 shoots a projectile
                }
            }
        }

        if (this.state === 'bankaiTwo' && this.isInBankaiTwo) {
            if (this.frameIndex >= this.frameCount - 1) {
                console.log('BankaiTwo animation complete');
                // The transition to special attack is handled by the timeout in the combo method
            }
        } else if (this.specialAttackActive) {
            // ... existing special attack code ...
        }

        // Add special attack collision handling
        if (this.specialAttackActive && this.hitbox.active) {
            console.log('[Special Attack Update] Checking collision:', {
                specialAttackActive: this.specialAttackActive,
                hitboxActive: this.hitbox.active,
                state: this.state
            });

            // Check if we have an opponent reference
            if (!this.opponent) {
                console.log('[Special Attack] No opponent reference found');
                return;
            }

            // Get hitbox position
            const hitboxPos = this.getHitboxPosition();
            console.log('[Special Attack] Hitbox Position:', {
                x: hitboxPos.x,
                y: hitboxPos.y,
                width: this.hitbox.width,
                height: this.hitbox.height,
                opponentPos: {
                    x: this.opponent.position.x,
                    y: this.opponent.position.y,
                    width: this.opponent.width,
                    height: this.opponent.height
                }
            });

            // Check collision
            const collision = (
                hitboxPos.x < this.opponent.position.x + this.opponent.width &&
                hitboxPos.x + this.hitbox.width > this.opponent.position.x &&
                hitboxPos.y < this.opponent.position.y + this.opponent.height &&
                hitboxPos.y + this.hitbox.height > this.opponent.position.y
            );

            console.log('[Special Attack] Collision Check:', {
                collision,
                hasDealtDamage: this.hasDealtDamage
            });

            // If collision detected and haven't dealt damage yet
            if (collision && !this.hasDealtDamage) {
                console.log('[Special Attack] Attempting to deal damage');
                const damage = this.hitboxConfigs.specialAttack.damage;
                const hitPosition = {
                    x: hitboxPos.x + (this.hitbox.width / 2),
                    y: hitboxPos.y + (this.hitbox.height / 2)
                };

                // Deal damage to opponent
                this.opponent.takeDamage(damage, hitPosition, 'specialAttack');
                this.hasDealtDamage = true;

                console.log('[Special Attack] Damage dealt:', {
                    damage,
                    hitPosition,
                    opponentNewHealth: this.opponent.health ? this.opponent.health.current : 'No health component'
                });
            }
        }
    }

    getDamageForAttack(attackType) {
        const config = this.hitboxConfigs[attackType];
        if (config.hits) {
            return config.hits[this.currentHitIndex].damage;
        }
        
        switch(attackType) {
            case 'attack1': return 6;
            case 'attack3': return 4;
            case 'attack4': return 60;
            case 'closeAttack': return 5;
            case 'specialAttack': return 40;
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
                ? this.position.x - 50
                : this.position.x + this.width + 20,
            y: this.position.y + (this.height * 0.5)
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
                ? this.position.x - 50
                : this.position.x + this.width + 20,
            y: this.position.y + (this.height * 0.1)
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

    // Add new method to handle the teleport sequence
    startTeleportSequence() {
        console.log('[Sprite] Starting teleport sequence');
        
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
        this.state = 'teleporting';
        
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

        // Only stop closeAttackSound if in attack3 state
        if (this.state !== 'attack3') {
            soundMap.attack3Sound = attack3Sound;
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
        
        // Clear combat states but keep the sprite visible
        this.isDead = true;
        this.isAttacking = false;
        this.isInSpecialAttack = false;
        this.isBackTeleporting = false;
        this.isStunned = false;
        this.velocity.x = 0;
        this.velocity.y = 0;
        
        // Clear any ongoing effects - safely check if they exist first
        if (this.bfollow3Effect) {
            this.bfollow3Effect.active = false;
        }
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

    // Add this method to create the ground break effect
    createGroundBreakEffect() {
        const effectPosition = {
            x: this.isFacingLeft ? 
                this.position.x - 400 :  // Adjust this value when facing left
                this.position.x + 160,   // Adjust this value when facing right
            y: this.position.y + 100      // Adjust this value to change vertical position
        };

        const effect = new GroundBreakEffect({ //dwadawdwadawdwadawaw
            position: effectPosition,
            width: 400,
            height: 200
        });

        this.groundBreakEffects.push(effect);
    }
}

export default SarahSprite