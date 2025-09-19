class RitaCombo {
    constructor(sprite) {
        this.sprite = sprite
        this.attackQueue = []          // Stores sequence of attacks waiting to be processed
        this.isProcessingAttack = false // Prevents multiple attacks from processing simultaneously
        this.waitingForCombo = false   // Tracks if we're in the middle of a potential combo
        this.attackCooldown = 0        // General cooldown between any attacks
        this.comboResetTimeout = null  // Timer for combo window
        this.pendingInput = false  // Add this new flag
        this.hasExecutedAttack5 = false
    }
 
    handleAttackInput(attackType) {
        // First check if sprite is in the air
        if (!this.sprite.isGrounded) {
            // Only allow attack3 while in the air
            if (attackType === 'attack3') {
                this.attack3();
            }
            return; // Block all other attacks while in air
        }

        // If grounded, handle attacks normally
        switch(attackType) {
            case 'space':
                this.handleComboAttack()
                break
            case 'attack1':
                this.attack1()
                break
            case 'attack3':
                this.attack3()
                break
            case 'attack4':
                this.attack4()
                break
            case 'attack5':
                this.closeAttack()
                break
            case 'specialAttack':
                this.specialAttack()
                break
            case 'rangedAttack':
                this.rangedAttack();
                break;
        }
    }

    handleComboAttack() {
        // If we're in attack2, ignore all inputs
        if (this.sprite.state === 'attack2') {
            console.log('In attack2, waiting for attack3')
            return  // Just return, don't set pendingInput here
        }

        // If we're in attack1 or attack5 and it's still playing
        if ((this.sprite.state === 'attack1' || this.sprite.state === 'closeAttack') && this.sprite.isAttacking) {
            console.log('Attack in progress, setting up for next combo hit')
            this.pendingInput = true
            return
        }

        // If we're waiting for combo and receive input
        if (this.waitingForCombo && !this.sprite.isAttacking && !this.isProcessingAttack) {
            console.log('Combo input received')
            this.isProcessingAttack = true
            
            // If we haven't done attack5 yet, do it next
            if (!this.hasExecutedAttack5) {
                console.log('Executing attack5 (part 2 of combo)')
                this.closeAttack()
                this.hasExecutedAttack5 = true
                return
            }
            
            // If we've done attack5 but not attack2, do attack2
            if (!this.sprite.hasExecutedAttack2) {  // Add this flag
                console.log('Executing attack2 (part 3 of combo)')
                this.attack2()
                return
            }
        }

        // Start new attack sequence
        if (!this.sprite.isAttacking && !this.isProcessingAttack && this.attackCooldown <= 0) {
            console.log('Starting new attack sequence')
            this.isProcessingAttack = true
            this.attack1()
            this.waitingForCombo = true
            this.hasExecutedAttack5 = false
            this.sprite.hasExecutedAttack2 = false  // Reset the flag
            
            if (this.comboResetTimeout) {
                clearTimeout(this.comboResetTimeout)
            }
            this.comboResetTimeout = setTimeout(() => {
                this.resetComboState()
            }, 800) // Initial combo window
        }
    }

    resetComboState() {
        console.log('Resetting combo state')
        this.waitingForCombo = false
        this.pendingInput = false
        this.isProcessingAttack = false
        this.hasExecutedAttack5 = false
        this.sprite.hasExecutedAttack2 = false  // Reset the flag  d
        if (this.comboResetTimeout) {
            clearTimeout(this.comboResetTimeout)
            this.comboResetTimeout = null
        }
    }

    attack1() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) { ///dawdawdqada
            console.log('=== ATTACK 1 START ===')
            this.sprite.isAttacking = true
            this.sprite.switchSprite('attack1')
            this.sprite.hasDealtDamage = false
            this.attackCooldown = 30
            this.sprite.activateHitbox('attack1')
            
            setTimeout(() => {
                console.log('=== ATTACK 1 END ===')
                this.sprite.isAttacking = false
                this.isProcessingAttack = false
                
                // Small buffer time after attack1 ends
                setTimeout(() => {
                    if (this.pendingInput && this.waitingForCombo) {
                        console.log('Processing pending combo input')
                        this.pendingInput = false
                        this.closeAttack()
                        this.hasExecutedAttack5 = true
                    }
                }, 50) // Shorter buffer for tighter timing
            }, 300)
        }
    }

    attack2() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            console.log('=== ATTACK 2 START ===')
            this.sprite.isAttacking = true
            this.sprite.switchSprite('attack2')
            this.sprite.hasDealtDamage = false
            this.attackCooldown = 45
            this.sprite.activateHitbox('attack2')
            this.sprite.hasExecutedAttack2 = true  // Set the flag
            
            setTimeout(() => {
                console.log('=== ATTACK 2 END ===')
                this.sprite.isAttacking = false
                this.isProcessingAttack = false
                this.attack3()  // Automatically trigger attack3
            }, 400)
        }
    }

    attack3() {
        // Allow attack3 even if already attacking when in the air
        if ((!this.sprite.isGrounded || (!this.sprite.isAttacking && this.attackCooldown <= 0))) {
            console.log('=== ATTACK 3 START ===')
            this.sprite.isAttacking = true
            this.sprite.switchSprite('attack3')
            this.sprite.hasDealtDamage = false
            this.attackCooldown = 60
            this.sprite.activateHitbox('attack3')
            
            setTimeout(() => {
                console.log('=== ATTACK 3 END ===')
                this.sprite.isAttacking = false
                this.resetComboState()
            }, 500)
        }
    }

    getDistanceToOpponent() {
        if (!this.sprite.opponent) {
            console.log('No opponent found!');
            return Infinity;
        }
        
        const playerCenter = this.sprite.position.x + (this.sprite.width / 2);
        const opponentCenter = this.sprite.opponent.position.x + (this.sprite.opponent.width / 2);
        
        const distance = Math.abs(playerCenter - opponentCenter);
        console.log('Player center:', playerCenter);
        console.log('Opponent center:', opponentCenter);
        
        return distance;
    }

    closeAttack() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            console.log('=== ATTACK 5 START ===')
            this.sprite.isAttacking = true
            this.sprite.switchSprite('closeAttack')
            this.sprite.hasDealtDamage = false
            this.attackCooldown = 35
            this.sprite.activateHitbox('closeAttack')
            
            setTimeout(() => {
                console.log('=== ATTACK 5 END ===')
                this.sprite.isAttacking = false
                this.isProcessingAttack = false
                
                // Small buffer time after attack5 ends
                setTimeout(() => {
                    if (this.pendingInput && this.waitingForCombo) {
                        console.log('Processing pending combo input for final hit')
                        this.pendingInput = false
                        this.attack2()
                    }
                }, 50) // Shorter buffer for tighter timing
            }, 350)
        }
    }

    attack4() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            // Check power before proceeding
            if (!this.sprite.health || !this.sprite.health.hasSufficientPower(100)) {
                console.log('[Attack4] Insufficient power - need 100 points');
                return false; // Return false to indicate attack didn't execute
            }

            this.sprite.health.usePower(100); // Consume power
            this.sprite.isAttacking = true;
            this.sprite.switchSprite('attack4');
            this.sprite.hasDealtDamage = false;
            this.attackCooldown = 50;
            this.sprite.activateHitbox('attack4');
            
            
            setTimeout(() => {
                this.sprite.isAttacking = false;
            }, 450);
            return true; // Return true to indicate attack executed successfully
        }
        return false;
    }

    rangedAttack() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            this.sprite.isAttacking = true;
            this.sprite.switchSprite('rangedAttack');  // This will use the ranged attack animation
            this.sprite.hasDealtDamage = false;
            this.attackCooldown = 45;
            
            // Create projectile
            const projectilePosition = {
                x: this.sprite.isFacingLeft 
                    ? this.sprite.position.x - 50
                    : this.sprite.position.x + this.sprite.width + 20,
                y: this.sprite.position.y + (this.sprite.height * 0.3)
            };

            const projectile = new Projectile({
                position: projectilePosition,
                isFacingLeft: this.sprite.isFacingLeft
            });
            
            this.sprite.projectiles.push(projectile);

            setTimeout(() => {
                this.sprite.isAttacking = false;
                this.sprite.switchSprite('idle');
            }, 400);
        }
    }

    specialAttack() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            // Check power before proceeding
            if (!this.sprite.health || !this.sprite.health.hasSufficientPower(60)) {
                console.log('[Special Attack] Insufficient power - need 60 points');
                return false;
            }

            // Stop movement immediately when attack starts
            this.sprite.velocity.x = 0;
            this.sprite.velocity.y = 0;
            
            console.log('=== SPECIAL ATTACK SEQUENCE START ===');
            this.sprite.health.usePower(60);
            this.sprite.isAttacking = true;
            this.sprite.hasDealtDamage = false;
            this.attackCooldown = 45;

            // Start with bankaiTwo animation
            this.sprite.switchSprite('bankaiTwo');
            this.sprite.isInBankaiTwo = true;
            
            const bankaiTwoDuration = 800;
            
            setTimeout(() => {
                if (this.sprite.isAttacking) {
                    // Keep velocity at 0 during the attack
                    this.sprite.velocity.x = 0;
                    
                    console.log('=== BANKAI TWO COMPLETE, STARTING SPECIAL ATTACK SUMMON ===');
                    this.sprite.isInBankaiTwo = false;
                    this.sprite.specialAttackActive = true;
                    this.sprite.specialAttackFrame = 0;
                    this.sprite.specialAttackTimer = 0;
                    this.sprite.switchSprite('idle');

                    this.sprite.activateHitbox('specialAttack');
                    
                    setTimeout(() => {
                        console.log('=== SPECIAL ATTACK SEQUENCE END ===');
                        this.sprite.isAttacking = false;
                        this.sprite.specialAttackActive = false;
                    }, 400);
                }
            }, bankaiTwoDuration);
            return true;
        }
        return false;
    }

    update() {
        // Update attack cooldown every frame
        if (this.attackCooldown > 0) {
            this.attackCooldown--
        }
    }
}

export default RitaCombo

/* TIMING SUMMARY:
    - Combo Window: 600ms to input second hit
    - Attack 1: 
        - Duration: 300ms
        - Recovery: 300ms
        - Cooldown: 30 frames
    - Attack 2 (Combo): 
        - Duration: 400ms
        - Recovery: 700ms
        - Cooldown: 45 frames
    - Attack 3: 
        - Duration: 500ms
        - Cooldown: 60 frames

   Adjust these values to:
    - Make combos easier/harder (increase/decrease combo window)
    - Make attacks faster/slower (adjust durations)
    - Change attack frequency (modify cooldowns)
    - Alter recovery time between attacks (adjust recovery timings)
*/ 