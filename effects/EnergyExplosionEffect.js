class EnergyExplosionEffect {
    constructor({ position, width, height }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.finished = false;
        
        // Core energy ball properties
        this.energyCore = {
            x: position.x + width / 2,
            y: position.y + height / 2,
            radius: 5,
            maxRadius: 100,
            compression: 1, // For pulse effect
            phase: 'grow', // grow -> compress -> explode
            life: 1
        };
        
        // Effect arrays
        this.energyRings = [];
        this.particles = [];
        this.lightningArcs = [];
        this.shockwaves = [];
        
        // Create initial energy field
        this.createEnergyField();
    }

    createEnergyField() {
        // Create orbiting energy particles
        for (let i = 0; i < 40; i++) {
            const angle = (Math.PI * 2 * i) / 40;
            this.particles.push({
                x: this.energyCore.x,
                y: this.energyCore.y,
                angle: angle,
                radius: 30,
                speed: 0.1 + Math.random() * 0.1,
                size: 2 + Math.random() * 2,
                life: 1
            });
        }

        // Create lightning arcs
        for (let i = 0; i < 8; i++) {
            this.createLightningArc();
        }
    }

    createLightningArc() {
        const points = [];
        const baseAngle = Math.random() * Math.PI * 2;
        const arcLength = 5 + Math.random() * 3;
        
        for (let i = 0; i < arcLength; i++) {
            points.push({
                x: 0, y: 0,
                angle: baseAngle + (Math.random() - 0.5) * 0.5
            });
        }
        
        this.lightningArcs.push({
            points: points,
            life: 1,
            width: 1 + Math.random(),
            length: 20 + Math.random() * 30
        });
    }

    update() {
        // Update core energy ball
        if (this.energyCore.phase === 'grow') {
            this.energyCore.radius += 2;
            if (this.energyCore.radius >= this.energyCore.maxRadius) {
                this.energyCore.phase = 'compress';
            }
        } else if (this.energyCore.phase === 'compress') {
            this.energyCore.compression -= 0.05;
            if (this.energyCore.compression <= 0.3) {
                this.energyCore.phase = 'explode';
                this.createExplosion();
            }
        } else if (this.energyCore.phase === 'explode') {
            this.energyCore.life -= 0.02;
        }

        // Update particles
        this.particles.forEach(particle => {
            if (this.energyCore.phase === 'explode') {
                // Particles fly outward during explosion
                particle.radius += 15;
                particle.life -= 0.02;
            } else {
                // Particles orbit during charging
                particle.angle += particle.speed;
                particle.radius = this.energyCore.radius * 1.2;
            }
        });

        // Update lightning
        this.lightningArcs = this.lightningArcs.filter(arc => {
            arc.life -= 0.1;
            return arc.life > 0;
        });

        if (Math.random() < 0.3 && this.energyCore.phase !== 'explode') {
            this.createLightningArc();
        }

        // Update shockwaves
        this.shockwaves = this.shockwaves.filter(wave => {
            wave.radius += wave.speed;
            wave.life -= 0.02;
            return wave.life > 0;
        });

        // Check if effect is finished
        if (this.energyCore.phase === 'explode' && 
            this.energyCore.life <= 0 && 
            this.particles.every(p => p.life <= 0) &&
            this.shockwaves.length === 0) {
            this.finished = true;
        }
    }

    createExplosion() {
        // Create multiple shockwaves
        for (let i = 0; i < 5; i++) {
            this.shockwaves.push({
                x: this.energyCore.x,
                y: this.energyCore.y,
                radius: this.energyCore.radius * this.energyCore.compression,
                speed: 10 + i * 5,
                life: 1,
                color: `rgba(255, ${100 + i * 30}, 0, ${0.8 - i * 0.15})`
            });
        }
    }

    draw(c) {
        // Draw core energy ball
        if (this.energyCore.life > 0) {
            const gradient = c.createRadialGradient(
                this.energyCore.x, this.energyCore.y, 0,
                this.energyCore.x, this.energyCore.y, 
                this.energyCore.radius * this.energyCore.compression
            );
            
            gradient.addColorStop(0, `rgba(255, 200, 50, ${this.energyCore.life})`);
            gradient.addColorStop(0.5, `rgba(255, 100, 0, ${this.energyCore.life * 0.8})`);
            gradient.addColorStop(1, `rgba(255, 50, 0, 0)`);

            c.beginPath();
            c.arc(
                this.energyCore.x, this.energyCore.y,
                this.energyCore.radius * this.energyCore.compression,
                0, Math.PI * 2
            );
            c.fillStyle = gradient;
            c.fill();
            c.closePath();
        }

        // Draw particles
        this.particles.forEach(particle => {
            if (particle.life <= 0) return;
            
            const x = this.energyCore.x + Math.cos(particle.angle) * particle.radius;
            const y = this.energyCore.y + Math.sin(particle.angle) * particle.radius;
            
            c.beginPath();
            c.arc(x, y, particle.size, 0, Math.PI * 2);
            c.fillStyle = `rgba(255, ${150 + Math.random() * 105}, 0, ${particle.life})`;
            c.fill();
            c.closePath();
        });

        // Draw lightning arcs
        this.lightningArcs.forEach(arc => {
            c.beginPath();
            const baseX = this.energyCore.x;
            const baseY = this.energyCore.y;
            const radius = this.energyCore.radius * this.energyCore.compression;
            
            arc.points.forEach((point, i) => {
                const distance = (radius * 1.2) * (i / (arc.points.length - 1));
                point.x = baseX + Math.cos(point.angle) * distance;
                point.y = baseY + Math.sin(point.angle) * distance;
                
                if (i === 0) c.moveTo(point.x, point.y);
                else c.lineTo(point.x, point.y);
            });
            
            c.strokeStyle = `rgba(255, 200, 50, ${arc.life})`;
            c.lineWidth = arc.width;
            c.stroke();
            c.closePath();
        });

        // Draw shockwaves
        this.shockwaves.forEach(wave => {
            c.beginPath();
            c.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
            c.strokeStyle = wave.color;
            c.lineWidth = 2;
            c.stroke();
            c.closePath();
        });
    }
}

export default EnergyExplosionEffect; 