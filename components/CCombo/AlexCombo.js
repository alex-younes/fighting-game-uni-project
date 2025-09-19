class AlexCombo {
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
            // Only allow attack1 while in the air
            if (attackType === 'attack1') {
                this.attack1();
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
            case 'rangedAttack':
                this.rangedAttack();
                break;
        }
    }

    handleComboAttack() {
        // If we're in attack2, ignore all inputs
        if (this.sprite.state === 'attack2') {
            console.log('In attack2, ignoring input')
            return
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
                
                // Reset combo window for the final hit
                if (this.comboResetTimeout) {
                    clearTimeout(this.comboResetTimeout)
                }
                this.comboResetTimeout = setTimeout(() => {
                    this.resetComboState()
                }, 600) // Window for final hit
                
                return
            }
            
            // If we've done attack5, finish with attack2
            console.log('Executing attack2 (final part of combo)')
            this.attack2()
            return
        }

        // Start new attack sequence
        if (!this.sprite.isAttacking && !this.isProcessingAttack && this.attackCooldown <= 0) {
            console.log('Starting new attack sequence')
            this.isProcessingAttack = true
            this.attack1()
            this.waitingForCombo = true
            this.hasExecutedAttack5 = false
            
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
        if (this.comboResetTimeout) {
            clearTimeout(this.comboResetTimeout)
            this.comboResetTimeout = null
        }
    }

    attack1() {
        // Allow attack1 even if already attacking when in the air
        if ((!this.sprite.isGrounded || (!this.sprite.isAttacking && this.attackCooldown <= 0))) {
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
                
                // Only check for combo follow-up if on the ground
                if (this.sprite.isGrounded) {
                    setTimeout(() => {
                        if (this.pendingInput && this.waitingForCombo) {
                            console.log('Processing pending combo input')
                            this.pendingInput = false
                            this.closeAttack()
                            this.hasExecutedAttack5 = true
                        }
                    }, 50)
                }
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
            
            setTimeout(() => {
                console.log('=== ATTACK 2 END ===')
                this.sprite.isAttacking = false
                this.resetComboState()
            }, 400)
        }
    }

    attack3() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            // Check if we have enough power (30 points)
            if (!this.sprite.health || !this.sprite.health.hasSufficientPower(30)) {
                console.log('[Attack3] Insufficient power - need 30 points');
                return;
            }

            const distanceToOpponent = this.getDistanceToOpponent();
            const closeRange = 150;

            // Consume power before attack
            this.sprite.health.usePower(30);
            console.log('[Attack3] Consumed 30 power points');
            
            if (distanceToOpponent <= closeRange) {
                console.log('Close range detected - using closeAttack');
                this.sprite.isAttacking = true;
                this.sprite.switchSprite('closeAttack');
                this.sprite.hasDealtDamage = false;
                this.attackCooldown = 45;
                this.sprite.activateHitbox('closeAttack');
                
                setTimeout(() => {
                    this.sprite.isAttacking = false;
                    this.sprite.hasDealtDamage = false;
                }, 400);
            } else {
                console.log('Regular range - using attack3');
                this.sprite.isAttacking = true;
                this.sprite.switchSprite('attack3');
                this.sprite.hasDealtDamage = false;
                this.attackCooldown = 60;
                this.sprite.activateHitbox('attack3');
                
                setTimeout(() => {
                    this.sprite.isAttacking = false;
                    this.sprite.hasDealtDamage = false;
                }, 500);
            }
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
            // Check if we have enough power (100 points)
            if (!this.sprite.health || !this.sprite.health.hasSufficientPower(100)) {
                console.log('[Attack4] Insufficient power - need 100 points');
                return;
            }

            // Consume power before attack
            this.sprite.health.usePower(100);
            console.log('[Attack4] Consumed 100 power points');
            
            this.sprite.isAttacking = true;
            this.sprite.switchSprite('attack4');
            this.sprite.hasDealtDamage = false;
            this.attackCooldown = 50;
            this.sprite.activateHitbox('attack4');
            
            setTimeout(() => {
                this.sprite.isAttacking = false;
            }, 450);
        }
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

    update() {
        // Update attack cooldown every frame
        if (this.attackCooldown > 0) {
            this.attackCooldown--
        }
    }
}

export default AlexCombo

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