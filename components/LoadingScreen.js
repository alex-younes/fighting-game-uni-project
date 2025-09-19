export default class LoadingScreen {
    constructor() {
        this.isLoading = true;
        this.loadingText = 'Loading...';
        this.loadingDots = '';
        this.loadingDotsTimer = 0;
        this.loadingDotsInterval = 30;
    }

    draw(c) {
        if (!this.isLoading) return;

        // Clear the canvas
        c.clearRect(0, 0, c.canvas.width, c.canvas.height);

        // Draw background
        c.fillStyle = '#000';
        c.fillRect(0, 0, c.canvas.width, c.canvas.height);

        // Draw loading text
        c.font = '48px Arial';
        c.fillStyle = '#fff';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(this.loadingText + this.loadingDots, c.canvas.width / 2, c.canvas.height / 2);

        // Update loading dots
        this.loadingDotsTimer++;
        if (this.loadingDotsTimer >= this.loadingDotsInterval) {
            this.loadingDots = this.loadingDots.length < 3 ? this.loadingDots + '.' : '';
            this.loadingDotsTimer = 0;
        }
    }
} 