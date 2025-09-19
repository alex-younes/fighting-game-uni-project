class PlayerTwoSelector {
    constructor(selectionScreen) {
        this.selectionScreen = selectionScreen;
        this.initializeKeyListeners();
    }

    initializeKeyListeners() {
        window.addEventListener('keydown', (event) => {
            if (!this.selectionScreen.isActive || window.waitingForStart) return;

            switch(event.key) {
                case 'ArrowLeft':
                    this.selectionScreen.handleInput(2, 'left');
                    break;
                case 'ArrowRight':
                    this.selectionScreen.handleInput(2, 'right');
                    break;
                case 'Enter':
                    this.selectionScreen.handleInput(2, 'select');
                    break;
                case 'l':
                    this.selectionScreen.handleInput(2, 'cancel');
                    break;
            }
        });
    }

    reset() {
        console.log('[Selector] Resetting Player 2 selector');
    }
}

export default PlayerTwoSelector;