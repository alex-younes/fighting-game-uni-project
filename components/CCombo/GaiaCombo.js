class GaiaCombo {
    constructor(sprite) {
        this.sprite = sprite
        this.attackQueue = []
        this.isProcessingAttack = false
        this.waitingForCombo = false
        this.attackCooldown = 0
        this.comboResetTimeout = null
        this.pendingInput = false
        this.comboStep = 0
    }

    handleAttackInput(attackType) {
        // First check if sprite is in the air
        if (!this.sprite.isGrounded) {
            // Allow closeAttack while in the air
            if (attackType === 'space' || attackType === 'closeAttack') {
                this.closeAttack();
            }
            return; // Block all other attacks while in air dwdawdwawad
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
        // If we're in the middle of any attack animation, queue the input
        if (this.sprite.isAttacking) {
            console.log('Attack in progress, queuing next input')
            this.pendingInput = true
            return
        }

        // If we're waiting for second hit of combo
        if (this.waitingForCombo && this.comboStep === 1) {
            console.log('Executing second hit (closeAttack)')
            this.isProcessingAttack = true
            this.closeAttack()
            this.comboStep = 2
            return
        }

        // If we're waiting for third hit of combo
        if (this.waitingForCombo && this.comboStep === 2) {
            console.log('Executing final hit (attack3)')
            this.isProcessingAttack = true
            this.attack3()
            return
        }

        // Start new attack sequence
        if (!this.isProcessingAttack && this.attackCooldown <= 0) {
            console.log('Starting new combo sequence with attack1')
            this.isProcessingAttack = true
            this.attack1()
            this.waitingForCombo = true
            this.comboStep = 1
            
            if (this.comboResetTimeout) {
                clearTimeout(this.comboResetTimeout)
            }
            this.comboResetTimeout = setTimeout(() => {
                this.resetComboState()
            }, 800)
        }
    }

    resetComboState() {
        console.log('Resetting combo state')
        this.waitingForCombo = false
        this.pendingInput = false
        this.isProcessingAttack = false
        this.comboStep = 0
        if (this.comboResetTimeout) {
            clearTimeout(this.comboResetTimeout)
            this.comboResetTimeout = null
        }
    }

    attack1() {
        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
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
                
                // Process pending input after attack1
                setTimeout(() => {
                    if (this.pendingInput && this.waitingForCombo) {
                        console.log('Processing pending input after attack1')
                        this.pendingInput = false
                        this.handleComboAttack()
                    }
                }, 50)
            }, 300)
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
                
                // Remove the automatic attack3 trigger
                // Just reset pendingInput if it exists
                if (this.pendingInput) {
                    this.pendingInput = false
                }
            }, 350)
        }
    }

    attack4() {
        // Check if we have enough power (100 points) before allowing attack4
        if (!this.sprite.health || !this.sprite.health.hasSufficientPower(100)) {
            console.log('[Attack4] Not enough power - requires 100 power points');
            return false;  // Add return false to indicate attack wasn't executed
        }

        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            console.log('=== ATTACK 4 START ===');
            this.sprite.isAttacking = true;
            this.sprite.switchSprite('attack4');
            this.sprite.hasDealtDamage = false;
            this.attackCooldown = 50;

            // Use 100 power points for attack4
            this.sprite.health.usePower(100);
            
            // Set flag to prevent power gain during attack4
            this.sprite.isInSpecialAttack = true;

            this.sprite.activateHitbox('attack4');

            // Attack duration matches PlayerOneKeyListener duration
            setTimeout(() => {
                console.log('=== ATTACK 4 END ===');
                this.sprite.isAttacking = false;
                this.sprite.isInSpecialAttack = false; // Reset the flag
            }, 1600);  // Changed to 30 seconds to match movement block

            return true;  // Add return true to indicate attack was executed
        }
        return false;  // Add return false if attack couldn't be executed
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

        // correct


    } //correct    

    specialAttack() {
        // Check if we have enough power (50 points) before allowing special attack
        if (!this.sprite.health || !this.sprite.health.hasSufficientPower(50)) {
            console.log('[Special Attack] Not enough power - requires 50 power points');
            return;
        }

        if (!this.sprite.isAttacking && this.attackCooldown <= 0) {
            console.log('=== SPECIAL ATTACK SEQUENCE START ===')
            this.sprite.isAttacking = true
            this.sprite.hasDealtDamage = false
            this.attackCooldown = 45

            // Use 50 power points for the special attack
            this.sprite.health.usePower(50);
            
            // Set flag to prevent power gain during special attack
            this.sprite.isInSpecialAttack = true;

            // Start with bankaiTwo animation
            this.sprite.switchSprite('bankaiTwo')
            this.sprite.isInBankaiTwo = true
            
            // Calculate bankaiTwo duration
            const bankaiTwoDuration = 800;
            
            setTimeout(() => {
                if (this.sprite.isAttacking) {
                    console.log('=== BANKAI TWO COMPLETE, STARTING SPECIAL ATTACK SUMMON ===')
                    this.sprite.isInBankaiTwo = false
                    this.sprite.specialAttackActive = true
                    this.sprite.specialAttackFrame = 0
                    this.sprite.specialAttackTimer = 0
                    this.sprite.switchSprite('idle')
                    this.sprite.activateHitbox('specialAttack')
                    
                    setTimeout(() => {
                        console.log('=== SPECIAL ATTACK SEQUENCE END ===')
                        this.sprite.isAttacking = false
                        this.sprite.specialAttackActive = false
                        this.sprite.isInSpecialAttack = false; // Reset the flag
                    }, 400)
                }
            }, bankaiTwoDuration)
        }
    }

    update() {
        // Update attack cooldown every frame
        if (this.attackCooldown > 0) {
            this.attackCooldown--
        }
    }
}

export default GaiaCombo //dwadawdawwa

/* TIMING SUMMARY:
    - Combo Window: 600ms to input second hit
    - Attack 1: 
        - Duration: 300ms
        - Recovery: 300ms
        - Cooldown: 30 frames
    - Attack 3: 
        - Duration: 500ms
        - Cooldown: 60 frames

   Adjust these values to:
    - Make combos easier/harder (increase/decrease combo window)
    - Make attacks faster/slower (adjust durations)
    - Change attack frequency (modify cooldowns)
    - Alter recovery time between attacks (adjust recovery timings)
*/ 


