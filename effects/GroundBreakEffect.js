class GroundBreakEffect {
    constructor({ position, width = 400, height = 200 }) {
        this.position = position;
        this.width = width;
        this.height = height;
        this.spikes = [];
        this.shockwaves = [];
        this.duration = 25;
        this.currentFrame = 0;
        this.isActive = true;
        
        // Initialize effects
        this.initializeSpikes();
        this.initializeShockwaves();
    }

    initializeShockwaves() {
        // More moderate size with double circle effect
        this.shockwaves = [
            {
                radius: 10,
                maxRadius: this.width * 0.8, // More moderate size
                speed: 25,
                opacity: 1,
                color: 'rgba(255, 255, 255, 0.9)'
            },
            {
                radius: 5,
                maxRadius: this.width * 0.7,
                speed: 25,
                opacity: 0.8,
                color: 'rgba(200, 230, 255, 0.7)'
            }
        ];
    }

    initializeSpikes() {
        const centerX = this.position.x + this.width / 2;
        const centerY = this.position.y + this.height / 2;
        
        // Create main spikes
        for (let i = 0; i < 12; i++) {
            const baseAngle = (Math.PI * 2 * i) / 12;
            const length = Math.random() * (this.width / 2) + this.width / 3;
            
            // Create main spike
            this.spikes.push({
                points: this.generateSpikePoints(centerX, centerY, baseAngle, length),
                progress: 0,
                maxProgress: 1,
                width: Math.random() * 2 + 1, // Reduced width for thinner lines
                color: '#FFFFFF',
                glow: 15 // Reduced glow for sharper lines
            });

            // Add secondary spikes
            if (Math.random() > 0.5) {
                const subLength = length * 0.6;
                const subAngle = baseAngle + (Math.random() - 0.5) * 0.5;
                this.spikes.push({
                    points: this.generateSpikePoints(centerX, centerY, subAngle, subLength),
                    progress: 0,
                    maxProgress: 0.8,
                    width: Math.random() * 1.5 + 0.5, // Even thinner secondary spikes
                    color: '#FFFFFF',
                    glow: 10
                });
            }
        }
    }

    generateSpikePoints(startX, startY, angle, length) {
        const points = [{x: startX, y: startY}];
        let currentX = startX;
        let currentY = startY;
        
        const segments = Math.floor(Math.random() * 3) + 2;
        const segmentLength = length / segments;
        
        for (let i = 0; i < segments; i++) {
            const zigzag = (i % 2 === 0) ? 1 : -1;
            const spikeAngle = angle + (Math.random() * 0.8 - 0.4) + (zigzag * Math.PI / 8);
            
            currentX += Math.cos(spikeAngle) * segmentLength;
            currentY += Math.sin(spikeAngle) * segmentLength;
            
            points.push({x: currentX, y: currentY});
            
            if (Math.random() > 0.7 && i > 0) {
                const branchLength = segmentLength * 0.5;
                const branchAngle = spikeAngle + (Math.random() - 0.5) * Math.PI / 2;
                points.push({
                    x: currentX + Math.cos(branchAngle) * branchLength,
                    y: currentY + Math.sin(branchAngle) * branchLength
                });
                points.push({x: currentX, y: currentY});
            }
        }
        
        return points;
    }

    update() {
        if (!this.isActive) return;

        this.currentFrame++;
        
        // Single burst progression for spikes
        this.spikes.forEach(spike => {
            if (this.currentFrame < 5) { // Very quick initial burst
                spike.progress = Math.min(1, spike.progress + 0.4); // Faster single progression
            }
        });
        
        // Update shockwaves
        this.shockwaves.forEach(wave => {
            wave.radius += wave.speed;
            wave.opacity = Math.max(0, wave.opacity - 0.04); // Faster fade
        });
        
        if (this.currentFrame >= this.duration) {
            this.isActive = false;
        }
    }

    draw(c) {
        if (!this.isActive) return;

        c.save();
        
        const centerX = this.position.x + this.width / 2;
        const centerY = this.position.y + this.height / 2;

        // Draw enhanced double shockwaves
        this.shockwaves.forEach(wave => {
            if (wave.opacity <= 0) return;
            
            // Draw main outer ring
            c.beginPath();
            c.strokeStyle = wave.color;
            c.lineWidth = 4;
            c.globalAlpha = wave.opacity;
            c.arc(centerX, centerY, wave.radius, 0, Math.PI * 2);
            c.stroke();

            // Draw second ring slightly smaller
            c.beginPath();
            c.lineWidth = 3;
            c.globalAlpha = wave.opacity * 0.9;
            c.arc(centerX, centerY, wave.radius - 15, 0, Math.PI * 2);
            c.stroke();

            // Draw third ring even smaller
            c.beginPath();
            c.lineWidth = 2;
            c.globalAlpha = wave.opacity * 0.8;
            c.arc(centerX, centerY, wave.radius - 30, 0, Math.PI * 2);
            c.stroke();

            // Subtle gradient between rings
            const gradient = c.createRadialGradient(
                centerX, centerY, 0,
                centerX, centerY, wave.radius
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${wave.opacity * 0.2})`);
            gradient.addColorStop(0.5, `rgba(255, 255, 255, ${wave.opacity * 0.1})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            c.fillStyle = gradient;
            c.fill();
        });

        // Draw spikes with enhanced glow
        this.spikes.forEach(spike => {
            const points = spike.points;
            const progress = spike.progress;
            
            // Draw glow effect
            c.beginPath();
            c.strokeStyle = spike.color;
            c.lineWidth = spike.width + 2; // Reduced outer glow width
            c.shadowColor = '#FFFFFF';
            c.shadowBlur = spike.glow;
            
            for (let i = 0; i < points.length - 1; i++) {
                if (i / (points.length - 1) > progress) break;
                c.moveTo(points[i].x, points[i].y);
                c.lineTo(points[i + 1].x, points[i + 1].y);
            }
            c.stroke();
            
            // Draw core line
            c.beginPath();
            c.lineWidth = spike.width;
            c.shadowBlur = spike.glow * 1.5; // Adjusted glow multiplier
            
            for (let i = 0; i < points.length - 1; i++) {
                if (i / (points.length - 1) > progress) break;
                c.moveTo(points[i].x, points[i].y);
                c.lineTo(points[i + 1].x, points[i + 1].y);
            }
            c.stroke();
        });
        
        // Add intense white flash at the start
        if (this.currentFrame < 5) {
            const flashOpacity = 1 - (this.currentFrame / 5);
            c.fillStyle = `rgba(255, 255, 255, ${flashOpacity * 0.7})`;
            c.fillRect(this.position.x, this.position.y, this.width, this.height);
        }
        
        c.restore();
    }
}

export default GroundBreakEffect; 