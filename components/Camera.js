import { canvas } from '../utils/constants.js'

class Camera {
    constructor(arena) {
        this.position = { x: 0, y: 0 }
        this.scale = 1.0
        this.maxScale = 1.25  // Reduced from 1.5 for less extreme zoom in
        this.minScale = 1.0   // Normal state
        this.distanceThreshold = {
            min: 250,    // Increased minimum distance for zoom trigger
            max: 800     // Increased maximum distance for slower return to normal
        }
        this.smoothing = 0.05  // Reduced from 0.1 for smoother transitions
        this.arena = arena
    }

    update(player1, player2, canvas) {
        // Calculate the center point between players
        const centerX = (player1.position.x + player2.position.x) / 2
        const centerY = (player1.position.y + player2.position.y) / 2

        // Calculate horizontal distance between players
        const playerDistance = Math.abs(player1.position.x - player2.position.x)

        // Calculate target scale based on player distance
        let targetScale
        if (playerDistance <= this.distanceThreshold.min) {
            // Players are very close - maximum zoom in
            targetScale = this.maxScale
        } else if (playerDistance >= this.distanceThreshold.max) {
            // Players are far apart - normal state
            targetScale = this.minScale
        } else {
            // Players are at intermediate distance - interpolate scale
            const distanceRatio = (playerDistance - this.distanceThreshold.min) / 
                                (this.distanceThreshold.max - this.distanceThreshold.min)
            targetScale = this.maxScale - (distanceRatio * (this.maxScale - this.minScale))
        }

        // Smooth scale transition
        this.scale += (targetScale - this.scale) * this.smoothing

        // Update camera position with smoothing
        const targetX = centerX - (canvas.width / 2 / this.scale)
        const targetY = centerY - (canvas.height / 2 / this.scale)
        
        this.position.x += (targetX - this.position.x) * this.smoothing
        this.position.y += (targetY - this.position.y) * this.smoothing

        // Clamp camera position
        this.position.x = Math.max(0, Math.min(this.position.x, this.arena.width - canvas.width / this.scale))
        this.position.y = Math.max(0, Math.min(this.position.y, this.arena.height - canvas.height / this.scale))
    }

    applyTransform(c) {
        c.save()
        c.translate(canvas.width / 2, canvas.height / 2)
        c.scale(this.scale, this.scale)
        c.translate(
            -this.position.x - canvas.width / 2 / this.scale,
            -this.position.y - canvas.height / 2 / this.scale
        )
    }

    resetTransform(c) {
        c.restore()
    }

    reset() {
        console.log('[Debug] Resetting camera position');
        // Reset camera position and any other properties to their default values
        this.position.x = 0;
        this.position.y = 0;
        this.scale = 1;
        // Add any other camera properties that need to be reset
    }
}

export default Camera//fefewwegwfegedwqdwadaw