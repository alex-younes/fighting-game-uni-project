class GroundBreakEffect {
    constructor({ position, width, height }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.shockwaves = [];
        this.lightningBolts = [];
        this.energyRings = [];
        this.finished = false;
        
        // Initialize all effects at once
        this.createInitialEffects();
    }

    createInitialEffects() {
        // Create powerful shockwaves
        for (let i = 0; i < 5; i++) {
            this.shockwaves.push({
                x: this.position.x + this.width / 2,
                
                y: this.position.y + this.height / 2,
                radius: 0,
                maxRadius: 150 + i * 80,
                life: 1,
                speed: 8 + i * 3,
                color: `rgba(255, 0, 0, ${0.8 - i * 0.1})`
            });
        }

        // Create energy rings
        for (let i = 0; i < 3; i++) {
            this.energyRings.push({
                x: this.position.x + this.width / 2,
                y: this.position.y + this.height / 2,
                radius: 20,
                maxRadius: 100 + i * 60,
                life: 1,
                speed: 6 + i * 2,
                thickness: 15 - i * 3
            });
        }

        // Create lightning bolts
        for (let i = 0; i < 12; i++) {
            const points = [];
            let x = this.position.x + this.width / 2;
            let y = this.position.y + this.height / 2;
            
            const angle = (Math.PI * 2 * i) / 12;
            const length = 100 + Math.random() * 50;
            
            for (let j = 0; j < 6; j++) {
                const segment = (j + 1) / 6;
                points.push({
                    x: x + Math.cos(angle + (Math.random() - 0.5) * 1) * (length * segment),
                    y: y + Math.sin(angle + (Math.random() - 0.5) * 1) * (length * segment)
                });
            }

            this.lightningBolts.push({
                points,
                life: 0.7 + Math.random() * 0.3,
                width: 2 + Math.random() * 3,
                color: `rgba(255, ${20 + Math.random() * 30}, ${20 + Math.random() * 30}, 1)`
            });
        }
    }

    update() {
        // Update shockwaves
        for (let i = this.shockwaves.length - 1; i >= 0; i--) {
            const wave = this.shockwaves[i];
            wave.radius += wave.speed;
            wave.life -= 0.02;
            if (wave.life <= 0 || wave.radius >= wave.maxRadius) {
                this.shockwaves.splice(i, 1);
            }
        }

        // Update energy rings
        for (let i = this.energyRings.length - 1; i >= 0; i--) {
            const ring = this.energyRings[i];
            ring.radius += ring.speed;
            ring.life -= 0.015;
            ring.thickness *= 0.98;
            if (ring.life <= 0 || ring.radius >= ring.maxRadius) {
                this.energyRings.splice(i, 1);
            }
        }

        // Update lightning
        for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
            const bolt = this.lightningBolts[i];
            bolt.life -= 0.05;
            if (bolt.life <= 0) {
                this.lightningBolts.splice(i, 1);
            }
        }

        if (this.shockwaves.length === 0 && this.energyRings.length === 0 && this.lightningBolts.length === 0) {
            this.finished = true;
        }
    }

    draw(c) {
        // Draw shockwaves
        this.shockwaves.forEach(wave => {
            c.beginPath();
            c.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
            c.strokeStyle = wave.color;
            c.lineWidth = 4;
            c.stroke();
            c.closePath();
        });

        // Draw energy rings with fixed gradient
        this.energyRings.forEach(ring => {
            if (ring.radius <= 0) return; // Skip if radius is too small
            
            c.beginPath();
            c.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
            
            // Ensure gradient radii are always positive
            const outerRadius = Math.max(1, ring.radius);
            const innerRadius = Math.max(0, outerRadius - Math.max(1, ring.thickness));
            
            try {
                const gradient = c.createRadialGradient(
                    ring.x, ring.y, innerRadius,
                    ring.x, ring.y, outerRadius
                );
                gradient.addColorStop(0, `rgba(255, 0, 0, 0)`);
                gradient.addColorStop(0.4, `rgba(255, 50, 20, ${ring.life * 0.5})`);
                gradient.addColorStop(0.6, `rgba(255, 100, 50, ${ring.life * 0.8})`);
                gradient.addColorStop(1, `rgba(255, 0, 0, 0)`);
                c.fillStyle = gradient;
                c.fill();
            } catch (e) {
                // Fallback in case gradient creation fails
                c.strokeStyle = `rgba(255, 50, 20, ${ring.life * 0.5})`;
                c.lineWidth = 2;
                c.stroke();
            }
            
            c.closePath();
        });

        // Draw lightning bolts
        this.lightningBolts.forEach(bolt => {
            c.beginPath();
            c.moveTo(bolt.points[0].x, bolt.points[0].y);
            for (let i = 1; i < bolt.points.length; i++) {
                c.lineTo(bolt.points[i].x, bolt.points[i].y);
            }
            c.strokeStyle = bolt.color;
            c.lineWidth = bolt.width;
            c.stroke();
            c.closePath();
        });
    }
}

export default GroundBreakEffect; 