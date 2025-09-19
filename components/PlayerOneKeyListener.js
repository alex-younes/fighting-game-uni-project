import AlexCombo from './CCombo/AlexCombo.js'
import SamuraiCombos from './CCombo/RitaCombos.js'
import GaiaCombo from './CCombo/GaiaCombo.js'

class PlayerOneKeyListener {
    constructor(player, getGameState) {
        this.player = player
        this.getGameState = getGameState // Function to get current game state
        this.keys = {
            a: { pressed: false },
            d: { pressed: false },
            s: { pressed: false },
            space: { pressed: false },
            e: { pressed: false },
            r: { pressed: false },
            f: { pressed: false }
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
                 ['a', 'w', 'd', 's'].includes(event.key.toLowerCase()))) {
                return;
            }

            if (this.keys[event.key.toLowerCase()]?.pressed) return

            switch (event.key.toLowerCase()) {
                case 'a':
                    this.keys.a.pressed = true
                    break
                case 'd':
                    this.keys.d.pressed = true
                    break
                case 'w':
                    if (this.player.velocity.y === 0) {
                        this.player.velocity.y = -30
                        // Reset air attack flag when jumping
                        this.hasUsedAirAttack = false;
                    }
                    break
                case ' ':
                    if (!this.keys.space.pressed && this.combos) {
                        this.keys.space.pressed = true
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
                case 'e':
                    if (!this.keys.e.pressed && this.combos) {
                        this.keys.e.pressed = true;
                        if (this.player.constructor.name === 'SarahSprite') {
                            const attackExecuted = this.combos.handleAttackInput('specialAttack');
                            if (attackExecuted) {
                                this.specialAttackKeysBlocked = true;
                                this.player.velocity.x = 0;
                                
                                // Reset all movement key states
                                this.keys.a.pressed = false;
                                this.keys.d.pressed = false;
                                this.keys.s.pressed = false;
                                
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
                                this.keys.a.pressed = false;
                                this.keys.d.pressed = false;
                                this.keys.s.pressed = false;
                                
                                setTimeout(() => {
                                    this.specialAttackKeysBlocked = false;
                                }, 1300); // Gaia's special attack duration
                            }
                        } else {
                            this.combos.handleAttackInput('attack3');
                        }
                    }
                    break
                case 'f':
                    if (!this.keys.f.pressed && this.combos) {
                        this.keys.f.pressed = true;
                        
                        // Handle different characters
                        if (this.player.constructor.name === 'SarahSprite') {
                            const attackExecuted = this.combos.handleAttackInput('attack4');
                            if (attackExecuted) {
                                this.ritaAttack4KeysBlocked = true;
                                this.player.velocity.x = 0;
                                
                                // Reset movement key states
                                this.keys.a.pressed = false;
                                this.keys.d.pressed = false;
                                this.keys.s.pressed = false;
                                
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
                                this.keys.a.pressed = false;
                                this.keys.d.pressed = false;
                                this.keys.s.pressed = false;
                                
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
                case 's':
                    if (!this.keys.s.pressed && !this.player.isBackTeleporting) {
                        this.keys.s.pressed = true;
                        this.player.backTeleport();
                    }
                    break;
            }
        })

        window.addEventListener('keyup', (event) => {
            // Always allow key up events to prevent stuck keys
            switch (event.key.toLowerCase()) {
                case 'a':
                    this.keys.a.pressed = false
                    break
                case 'd':
                    this.keys.d.pressed = false
                    break
                case ' ':
                    this.keys.space.pressed = false
                    break
                case 'e':
                    this.keys.e.pressed = false
                    break
                case 'f':
                    this.keys.f.pressed = false
                    break
                case 's':
                    this.keys.s.pressed = false;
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
            if (this.keys.a.pressed) {
                this.player.velocity.x = -5
            } else if (this.keys.d.pressed) {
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

export default PlayerOneKeyListener