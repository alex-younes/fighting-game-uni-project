class CharacterHealth {
    constructor(maxHealth, position, color) {
        this.maxHealth = maxHealth
        this.currentHealth = maxHealth
        this.position = position
        this.color = color
        this.width = 400
        this.height = 30
        this.borderWidth = 4

        // Add stance bar properties
        this.stanceHeight = 15  // Smaller than health bar
        this.stanceGap = 5      // Gap between health and stance bars
        this.maxStance = 25     // Match the stance max from Sprite class
        this.currentStance = 25  // Current stance value
        this.stanceColor = '#ffff00'  // Yellow color for stance bar

        // Update teleport dots properties
        this.teleportDots = [
            { available: true, cooldown: 0 }
        ];
        this.dotRadius = 10;
        this.dotGap = 10;
        this.dotRechargeTime = 40000; // 40 seconds in milliseconds

        // Add power meter properties
        this.maxPower = 100
        this.currentPower = 0
        this.powerHeight = 15
        this.powerGap = 5
        this.powerColor = '#0088ff'  // Blue color for power meter
        this.powerRegenRate = 0.001    // Regen rate per frame
        this.powerHitBonus = 5       // Bonus per hit
        
        // Add auto-regeneration properties
        this.autoRegenRate = 0.01    // Rate of automatic regeneration
        this.lastRegenTime = Date.now()
        this.regenInterval = 16      // Regenerate every 16ms (approximately 60fps)
        this.sprite = null;
    }

    draw(c) {
        // Update power regeneration before drawing
        this.updateAutoRegeneration();
        
        // Draw health bar background
        c.fillStyle = '#000';
        c.fillRect(
            this.position.x,
            this.position.y,
            this.width,
            this.height
        );

        // Draw health
        c.fillStyle = this.color;
        const healthWidth = (this.currentHealth / this.maxHealth) * this.width;
        c.fillRect(
            this.position.x,
            this.position.y,
            healthWidth,
            this.height
        );

        // Draw health bar border
        c.strokeStyle = '#fff';
        c.lineWidth = 2;
        c.strokeRect(
            this.position.x,
            this.position.y,
            this.width,
            this.height
        );

        // Draw stance bar background
        c.fillStyle = '#000';
        c.fillRect(
            this.position.x,
            this.position.y + this.height + this.stanceGap,
            this.width,
            this.stanceHeight
        );

        // Draw stance
        c.fillStyle = this.stanceColor;
        const stanceWidth = (this.currentStance / this.maxStance) * this.width;
        c.fillRect(
            this.position.x,
            this.position.y + this.height + this.stanceGap,
            stanceWidth,
            this.stanceHeight
        );

        // Draw stance bar border
        c.strokeStyle = '#fff';
        c.lineWidth = 2;
        c.strokeRect(
            this.position.x,
            this.position.y + this.height + this.stanceGap,
            this.width,
            this.stanceHeight
        );

        // Draw power meter background
        c.fillStyle = '#000';
        c.fillRect(
            this.position.x,
            this.position.y + this.height + this.stanceGap + this.stanceHeight + this.powerGap,
            this.width,
            this.powerHeight
        );

        // Draw current power
        c.fillStyle = this.powerColor;
        const powerWidth = (this.currentPower / this.maxPower) * this.width;
        c.fillRect(
            this.position.x,
            this.position.y + this.height + this.stanceGap + this.stanceHeight + this.powerGap,
            powerWidth,
            this.powerHeight
        );

        // Draw power meter border
        c.strokeStyle = '#fff';
        c.lineWidth = 2;
        c.strokeRect(
            this.position.x,
            this.position.y + this.height + this.stanceGap + this.stanceHeight + this.powerGap,
            this.width,
            this.powerHeight
        );

        // Draw teleport dots (simplified for single dot)
        const dotY = this.position.y + this.height + this.stanceGap + this.stanceHeight + this.powerGap + this.powerHeight + 20;
        const dotX = this.position.x;
        const dot = this.teleportDots[0];
        
        // Draw dot border
        c.beginPath();
        c.arc(dotX + this.dotRadius, dotY, this.dotRadius + 2, 0, Math.PI * 2);
        c.fillStyle = '#222';
        c.fill();
        
        // Draw dot background
        c.beginPath();
        c.arc(dotX + this.dotRadius, dotY, this.dotRadius, 0, Math.PI * 2);
        c.fillStyle = dot.available ? '#00ff00' : '#333';
        c.fill();
        
        // Draw recharge progress if not available
        if (!dot.available && dot.cooldown > 0) {
            const progress = 1 - (dot.cooldown / this.dotRechargeTime);
            c.beginPath();
            c.moveTo(dotX + this.dotRadius, dotY);
            c.arc(dotX + this.dotRadius, dotY, this.dotRadius * 0.8, 
                -Math.PI/2, -Math.PI/2 + (Math.PI * 2 * progress));
            c.lineTo(dotX + this.dotRadius, dotY);
            c.fillStyle = '#555';
            c.fill();
        }
    }

    updateHealth(amount) {
        const newHealth = this.currentHealth + amount;
        // Cap health between 0 and maxHealth
        this.currentHealth = Math.max(0, Math.min(this.maxHealth, newHealth));
        
        console.log(`[Health] Current Health: ${this.currentHealth}/${this.maxHealth}`);
        
        // Return true if dead (health = 0)
        return this.currentHealth <= 0;
    }

    // Add method to update stance
    updateStance(amount) {
        this.currentStance = Math.max(0, Math.min(this.maxStance, this.currentStance + amount))
    }

    // Add method to set stance directly
    setStance(value) {
        this.currentStance = Math.max(0, Math.min(this.maxStance, value))
    }

    // Add method to use a teleport charge
    useTeleportCharge() {
        const availableDot = this.teleportDots.find(dot => dot.available);
        if (availableDot) {
            availableDot.available = false;
            availableDot.cooldown = this.dotRechargeTime;
            return true;
        }
        return false;
    }

    // Add method to update cooldowns
    updateTeleportCooldowns(deltaTime) {
        this.teleportDots.forEach(dot => {
            if (!dot.available && dot.cooldown > 0) {
                dot.cooldown = Math.max(0, dot.cooldown - deltaTime);
                if (dot.cooldown === 0) {
                    dot.available = true;
                }
            }
        });
    }

    // Add this new method
    getCurrentHealth() {
        return this.currentHealth;
    }

    // Modify updatePower to be simpler
    updatePower(isHitting = false) {
        if (isHitting) {
            this.currentPower = Math.min(this.maxPower, this.currentPower + this.powerHitBonus);
            console.log('Power after hit:', this.currentPower);
        }
    }
//coorect
    // Add method to use power
    usePower(amount) {
        if (this.currentPower >= amount) {
            this.currentPower -= amount
            return true
        }
        return false
    }

    // Add method to get current power
    getCurrentPower() {
        return this.currentPower
    }

    // Add new method for auto-regeneration
    updateAutoRegeneration() {
        const currentTime = Date.now();
        // Don't regenerate if in special attack
        if (this.sprite && this.sprite.isInSpecialAttack) {
            return;
        }
        
        if (currentTime - this.lastRegenTime >= this.regenInterval) {
            this.currentPower = Math.min(this.maxPower, this.currentPower + this.autoRegenRate);
            this.lastRegenTime = currentTime;
        }
    }

    // Update addPowerOnHit to check for special attack state
    addPowerOnHit(bonusAmount) {
        console.log('[Power Debug] Starting addPowerOnHit...');
        console.log('[Power Debug] Current power:', this.currentPower);
        console.log('[Power Debug] Bonus amount:', bonusAmount);

        // Simplified power increase logic while maintaining sprite check
        if (this.sprite && this.sprite.isInSpecialAttack) {
            console.log('[Power Debug] BLOCKED - Special Attack active');
            return;
        }

        const oldPower = this.currentPower;
        this.currentPower = Math.min(this.maxPower, this.currentPower + bonusAmount);
        console.log(`[Power Debug] Power updated: ${oldPower.toFixed(2)} → ${this.currentPower.toFixed(2)} (+${bonusAmount})`);
    }

    // Update hasSufficientPower for variable requirement
    hasSufficientPower(requiredAmount) {
        const hasEnough = this.currentPower >= requiredAmount;
        console.log(`[Power Check] Required: ${requiredAmount}, Current: ${this.currentPower.toFixed(2)} - ${hasEnough ? 'Sufficient' : 'Insufficient'}`);
        return hasEnough;
    }

    // Add this new method
    setSprite(sprite) {
        this.sprite = sprite;
        console.log('[Health Debug] Sprite reference set:', !!this.sprite);
    }
}

export default CharacterHealth