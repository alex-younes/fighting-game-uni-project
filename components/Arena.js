import { canvas, c } from '../utils/constants.js'

class Arena {
    constructor() {
        // Load sprite sheet
        this.backgroundImage = new Image()
        this.backgroundImage.src = './assets/arena/arena1.png'
        
        // Animation control 
        this.frameIndex = 0
        this.totalFrames = 8  // Adjust this to match your sprite sheet's frame count
        this.frameDuration = 1400 / 27  // 24 FPS animation
        this.lastFrameTime = 0
        this.isImageLoaded = false
        
        // Setup image onload
        this.backgroundImage.onload = () => {
            this.isImageLoaded = true
            this.frameWidth = this.backgroundImage.width / this.totalFrames
            this.frameHeight = this.backgroundImage.height
        }
        
        this.backgroundMusic = new Audio('./assets/Going_Down_Now.mp3')
        this.backgroundMusic.loop = true
        this.backgroundMusic.volume = 0.2
        
        this.width = canvas.width
        this.height = canvas.height
    }

    draw(ctx, timestamp = 0) {
        if (!this.isImageLoaded) {
            // Fallback while image loads
            ctx.fillStyle = '#1a1a1a'
            ctx.fillRect(0, 0, this.width, this.height)
            return
        }

        // Update frame based on timing
        if (timestamp - this.lastFrameTime >= this.frameDuration) {
            this.frameIndex = (this.frameIndex + 1) % this.totalFrames
            this.lastFrameTime = timestamp
        }

        // Draw current frame
        ctx.drawImage(
            this.backgroundImage,
            this.frameIndex * this.frameWidth, 0,  // Source x, y
            this.frameWidth, this.frameHeight,     // Source width, height
            0, 0,                                  // Destination x, y
            this.width, this.height                // Destination width, height
        )
    }

    startMusic() {
        // Start from 1 second into the track
        this.backgroundMusic.currentTime = 0.7;
        this.backgroundMusic.play().catch(error => {
            console.log("Background music failed to play:", error)
        })
    }

    stopMusic() {
        if (this.backgroundMusic) {
            this.backgroundMusic.pause();
            this.backgroundMusic.currentTime = 0;
        }
    }
}

export default Arena