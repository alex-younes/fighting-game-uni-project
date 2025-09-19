import AlexCombo from './CCombo/AlexCombo.js'
import SamuraiCombos from './CCombo/RitaCombos.js'
import GaiaCombo from './CCombo/GaiaCombo.js'

class PlayerTwoKeyListener {
    constructor(player, getGameState) {
        this.player = player
        this.getGameState = getGameState // Function to get current game state
        this.keys = {
            ArrowLeft: { pressed: false },
            ArrowRight: { pressed: false },
            ArrowDown: { pressed: false },
            '4': { pressed: false },
            '8': { pressed: false },
            '9': { pressed: false }
        }
 
        // Add new property to track Rita's attack4 key block
        this.ritaAttack4KeysBlocked = false;

        // Add new flag for air attack
        this.hasUsedAirAttack = false;

        // Add new property to track both attack4 and bankaiTwo key blocks
        this.ritaBankaiTwoKeysBlocked = false;

        // Add a new property to track special attack state
        this.specialAttackKeysBlocked = false;

        // Create appropriate combo system based on character type
        if (this.player.constructor.name === 'AlexSprite') {
            this.combos = new AlexCombo(this.player)
        } else if (this.player.constructor.name === 'SarahSprite') {
            this.combos = new SamuraiCombos(this.player)
        } else if (this.player.constructor.name === 'GaiaSprite') {
            this.combos = new GaiaCombo(this.player)
        }

        this.initializeKeyListeners()
    }

    initializeKeyListeners() {
        window.addEventListener('keydown', (event) => {
            // Block movement keys for both attack4 and bankaiTwo
            if (this.getGameState() === 'gameOver' || 
                ((this.ritaAttack4KeysBlocked || this.ritaBankaiTwoKeysBlocked || this.specialAttackKeysBlocked) && 
                 ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].includes(event.key))) {
                return;
            }

            if (this.keys[event.key]?.pressed) return

            switch (event.key) {
                case 'ArrowLeft':
                    this.keys.ArrowLeft.pressed = true
                    break
                case 'ArrowRight':
                    this.keys.ArrowRight.pressed = true
                    break
                case 'ArrowUp':
                    if (this.player.velocity.y === 0) {
                        this.player.velocity.y = -30
                        this.hasUsedAirAttack = false;
                    }
                    break
                case '4':
                    if (!this.keys['4'].pressed && this.combos) {
                        this.keys['4'].pressed = true
                        // Check if in air and hasn't used air attack yet
                        if (this.player.velocity.y !== 0 && !this.hasUsedAirAttack) {
                            // Different air attacks for different characters
                            if (this.player.constructor.name === 'SarahSprite') {
                                this.combos.handleAttackInput('attack3')  // Rita's air attack
                            } else if (this.player.constructor.name === 'AlexSprite') {
                                this.combos.handleAttackInput('attack1')  // Alex's air attack
                            } else if (this.player.constructor.name === 'GaiaSprite') {
                                this.combos.handleAttackInput('closeAttack')  // Gaia's air attack
                            }
                            this.hasUsedAirAttack = true; // Mark air attack as used
                        } else if (this.player.velocity.y === 0) {
                            this.combos.handleAttackInput('space') // Normal ground combo
                        }
                    }
                    break
                case '8':
                    if (!this.keys['8'].pressed && this.combos) {
                        this.keys['8'].pressed = true;
                        if (this.player.constructor.name === 'SarahSprite') {
                            const attackExecuted = this.combos.handleAttackInput('specialAttack');
                            if (attackExecuted) {
                                this.specialAttackKeysBlocked = true;
                                this.player.velocity.x = 0;
                                
                                // Reset all movement key states
                                this.keys.ArrowLeft.pressed = false;
                                this.keys.ArrowRight.pressed = false;
                                this.keys.ArrowDown.pressed = false;
                                
                                setTimeout(() => {
                                    this.specialAttackKeysBlocked = false;
                                }, 1200);
                            }
                        } else if (this.player.constructor.name === 'GaiaSprite') {
                            const attackExecuted = this.combos.handleAttackInput('specialAttack');
                            if (attackExecuted) {
                                this.specialAttackKeysBlocked = true;
                                this.player.velocity.x = 0;
                                
                                // Reset movement key states
                                this.keys.ArrowLeft.pressed = false;
                                this.keys.ArrowRight.pressed = false;
                                this.keys.ArrowDown.pressed = false;
                                
                                setTimeout(() => {
                                    this.specialAttackKeysBlocked = false;
                                }, 1300); // Gaia's special attack duration
                            }
                        } else {
                            this.combos.handleAttackInput('attack3');
                        }
                    }
                    break
                case '9':
                    if (!this.keys['9'].pressed && this.combos) {
                        this.keys['9'].pressed = true;
                        
                        // Handle different characters
                        if (this.player.constructor.name === 'SarahSprite') {
                            const attackExecuted = this.combos.handleAttackInput('attack4');
                            if (attackExecuted) {
                                this.ritaAttack4KeysBlocked = true;
                                this.player.velocity.x = 0;
                                
                                // Reset movement key states
                                this.keys.ArrowLeft.pressed = false;
                                this.keys.ArrowRight.pressed = false;
                                this.keys.ArrowDown.pressed = false;
                                
                                setTimeout(() => {
                                    this.ritaAttack4KeysBlocked = false;
                                }, 1200);  // Rita's duration: 1.2 seconds
                            }
                        } 
                        else if (this.player.constructor.name === 'GaiaSprite') {
                            const attackExecuted = this.combos.handleAttackInput('attack4');
                            if (attackExecuted) {
                                this.ritaAttack4KeysBlocked = true;
                                this.player.velocity.x = 0;
                                
                                // Reset movement key states
                                this.keys.ArrowLeft.pressed = false;
                                this.keys.ArrowRight.pressed = false;
                                this.keys.ArrowDown.pressed = false;
                                
                                setTimeout(() => {
                                    this.ritaAttack4KeysBlocked = false;
                                }, 1600);  // Changed to 30 seconds for Gaia's attack4
                            }
                        } 
                        else {
                            this.combos.handleAttackInput('attack4');
                        }
                    }
                    break
                case 'ArrowDown':
                    if (!this.keys.ArrowDown.pressed && !this.player.isBackTeleporting) {
                        this.keys.ArrowDown.pressed = true;
                        this.player.backTeleport();
                    }
                    break;
            }
        })

        window.addEventListener('keyup', (event) => {
            // Always allow key up events to prevent stuck keys
            switch (event.key) {
                case 'ArrowLeft':
                    this.keys.ArrowLeft.pressed = false
                    break
                case 'ArrowRight':
                    this.keys.ArrowRight.pressed = false
                    break
                case '4':
                    this.keys['4'].pressed = false
                    break
                case '8':
                    this.keys['8'].pressed = false
                    break
                case '9':
                    this.keys['9'].pressed = false
                    break
                case 'ArrowDown':
                    this.keys.ArrowDown.pressed = false
                    break;
            }
        })
    }

    update() {
        // Don't process updates if game is over
        if (this.getGameState() === 'gameOver') {
            return;
        }

        // Reset air attack flag when player lands
        if (this.player.velocity.y === 0 && this.player.isGrounded) {
            this.hasUsedAirAttack = false;
        }

        // Handle movement
        if (!this.player.isAttacking) {
            if (this.keys.ArrowLeft.pressed) {
                this.player.velocity.x = -5
            } else if (this.keys.ArrowRight.pressed) {
                this.player.velocity.x = 5
            } else {
                this.player.velocity.x = 0
            }
        }

        // Update combos if they exist
        if (this.combos) {
            this.combos.update()
        }
    }
}

export default PlayerTwoKeyListener