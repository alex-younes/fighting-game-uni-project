const projectileImage = new Image();
projectileImage.src = './assets/Alex/shoot.png';

const shoot2Image = new Image();
shoot2Image.src = './assets/Sarah/shoot2.png';

class SarahProjectile {
    constructor({ position, isFacingLeft, type = 'normal' }) {
        this.position = { ...position };
        this.isFacingLeft = isFacingLeft;
        this.type = type;
        this.initialPosition = { ...position };
        
        if (type === 'shoot2') {
            this.width = 200;
            this.height = 50;
            this.image = shoot2Image;
            this.speed = 10;
            this.damage = 21;
            this.active = true;
            this.isVisible = true;
            this.lastHitTime = 0;
            this.hitCooldown = 100;
            this.blinkSpeed = 6;
            this.blinkTimer = 0;
            this.opacity = 1.0;
            this.maxDistance = 800;
            
            this.collisionBox = {
                width: 200,
                height: 200,
                offset: {
                    left: {
                        x: 20,
                        y: 1
                    },
                    right: {
                        x: 20,
                        y: 1
                    }
                }
            };
        } else {
            this.width = 250;
            this.height = 250;
            this.image = projectileImage;
            this.speed = 6;
            this.damage = 5;
            this.active = true;
            this.isVisible = true;
            this.lastHitTime = 0;
            this.hitCooldown = 100;
            this.blinkSpeed = 6;
            this.blinkTimer = 0;
            this.opacity = 1.0;
            this.maxDistance = 800;
            
            this.collisionBox = {
                width: 200,
                height: 200,
                offset: {
                    x: 20,
                    y: 100
                }
            };
        }

        this.attackType = type === 'normal' ? 'attack3' : type;
    }

    update(c, canvas) {
        this.blinkTimer++;
        if (this.blinkTimer >= this.blinkSpeed) {
            this.isVisible = !this.isVisible;
            this.blinkTimer = 0;
        }

        this.position.x += this.isFacingLeft ? -this.speed : this.speed;
        const distanceTraveled = Math.abs(this.position.x - this.initialPosition.x);
        this.opacity = Math.max(0, 1 - (distanceTraveled / this.maxDistance));

        if (this.position.x < 0 || this.position.x > canvas.width || this.opacity <= 0) {
            this.active = false;
            return;
        }
        if (this.active && this.isVisible) {
            this.draw(c);
        }
    }

    draw(c) {
        if (!this.active || !this.isVisible) return;
        
        c.save();
        c.globalAlpha = this.opacity;
        
        if (this.isFacingLeft) {
            const drawX = this.type === 'shoot2' ? 
                this.position.x - 100 :  // Left-facing offset for shoot2
                this.position.x + this.width;
            
            c.translate(drawX, this.position.y);
            c.scale(-1, 1);
            c.drawImage(
                this.image,
                0,
                0,
                this.image.width,
                this.image.height,
                0,
                0,
                this.width,
                this.height
            );
        } else {
            const drawX = this.type === 'shoot2' ? 
                this.position.x + 200 :   // Right-facing offset for shoot2
                this.position.x;
            
            c.drawImage(
                this.image,
                0,
                0,
                this.image.width,
                this.image.height,
                drawX,
                this.position.y,
                this.width,
                this.height
            );
        }
        
        c.restore();
    }

    checkHit(opponent) {
        if (!this.active) return false;
        
        if (this.type === 'normal' && opponent.state === 'closeAttack') {
            return false;
        }
        
        const currentTime = Date.now();
        if (currentTime - this.lastHitTime < this.hitCooldown) {
            return false;
        }
        
        const offset = this.isFacingLeft ? 
            this.collisionBox?.offset.left : 
            this.collisionBox?.offset.right;
        
        const hitboxX = this.position.x + (offset?.x || 0);
        const hitboxY = this.position.y + (offset?.y || 0);
        const hitboxWidth = this.collisionBox?.width || this.width;
        const hitboxHeight = this.collisionBox?.height || this.height;
        
        const hit = (
            hitboxX < opponent.position.x + opponent.width &&
            hitboxX + hitboxWidth > opponent.position.x &&
            hitboxY < opponent.position.y + opponent.height &&
            hitboxY + hitboxHeight > opponent.position.y
        );
        
        if (hit) {
            this.lastHitTime = currentTime;
            opponent.takeDamage(this.damage, null, this.attackType);
            this.hasHitTarget = true;
        }
        
        return hit;
    }
}

export default SarahProjectile; 