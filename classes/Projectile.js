const projectileImage = new Image();
projectileImage.src = './assets/Alex/shoot.png';

const shoot2Image = new Image();
shoot2Image.src = './assets/Alex/shoot2.png';

const bfollow3Image = new Image(); 
bfollow3Image.src = './assets/Alex/Bfollow3.png';

class Projectile {
    constructor({ position, isFacingLeft, type = 'normal' }) {
        this.position = { ...position };
        this.isFacingLeft = isFacingLeft;
        this.type = type;
        this.initialPosition = { ...position };
        
        if (type === 'bfollow3') {
            this.width = 230;
            this.height = 230;
            this.image = bfollow3Image;
            this.frameCount = 3;
            this.currentFrame = 0;
            this.frameTimer = 0;
            this.showDuration = 8;
            this.pauseDuration = 4;
            this.damage = 25;
            this.active = true;
            this.isVisible = true;
            this.moveDistance = 150;
            
            this.animationPhase = 'showing';
            console.log('Bfollow3 projectile created');
        } else if (type === 'shoot2') {
            this.width = 250;
            this.height = 250;
            this.image = shoot2Image;
            this.speed = 10;
            this.damage = 15;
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
        if (this.type === 'bfollow3') {
            this.frameTimer++;
            
            switch(this.animationPhase) {
                case 'showing':
                    if (this.frameTimer >= this.showDuration) {
                        this.isVisible = false;
                        this.animationPhase = 'pausing';
                        this.frameTimer = 0;
                    }
                    break;
                    
                case 'pausing':
                    if (this.frameTimer >= this.pauseDuration) {
                        this.currentFrame++;
                        if (this.currentFrame >= this.frameCount) {
                            this.active = false;
                            return;
                        }
                        const moveAmount = this.moveDistance * this.currentFrame;
                        this.position.x = this.isFacingLeft 
                            ? this.initialPosition.x - moveAmount
                            : this.initialPosition.x + moveAmount;
                        
                        this.isVisible = true;
                        this.animationPhase = 'showing';
                        this.frameTimer = 0;
                    }
                    break;
            }
            
            if (this.isVisible) {
                this.draw(c);
            }
        } else {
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
    }

    draw(c) {
        if (!this.active || !this.isVisible) return;
        
        c.save();
        
        if (this.type === 'normal' || this.type === 'shoot2') {
            c.globalAlpha = this.opacity;
        }
        
        if (this.type === 'bfollow3') {
            const frameWidth = this.image.width / this.frameCount;
            
            if (this.isFacingLeft) {
                c.translate(this.position.x + this.width, this.position.y);
                c.scale(-1, 1);
                c.drawImage(
                    this.image,
                    this.currentFrame * frameWidth,
                    0,
                    frameWidth,
                    this.image.height,
                    0,
                    0,
                    this.width,
                    this.height
                );
            } else {
                c.drawImage(
                    this.image,
                    this.currentFrame * frameWidth,
                    0,
                    frameWidth,
                    this.image.height,
                    this.position.x,
                    this.position.y,
                    this.width,
                    this.height
                );
            }
        } else {
            if (this.isFacingLeft) {
                c.translate(this.position.x + this.width, this.position.y);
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
                c.drawImage(
                    this.image,
                    0,
                    0,
                    this.image.width,
                    this.image.height,
                    this.position.x,
                    this.position.y,
                    this.width,
                    this.height
                );
            }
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
        
        const hitboxX = this.position.x + (this.collisionBox?.offset.x || 0);
        const hitboxY = this.position.y + (this.collisionBox?.offset.y || 0);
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

export default Projectile; 