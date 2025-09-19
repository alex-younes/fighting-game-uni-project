class PlayerOneSelector {
    constructor(selectionScreen) {
        this.selectionScreen = selectionScreen;
        this.initializeKeyListeners();
    }

    initializeKeyListeners() {
        window.addEventListener('keydown', (event) => {
            if (!this.selectionScreen.isActive || window.waitingForStart) return;

            switch(event.key.toLowerCase()) {
                case 'a':
                    this.selectionScreen.handleInput(1, 'left');
                    break;
                case 'd':
                    this.selectionScreen.handleInput(1, 'right');
                    break;
                case ' ':  // Space
                    this.selectionScreen.handleInput(1, 'select');
                    break;
                case 'e':  // Add cancel option
                    this.selectionScreen.handleInput(1, 'cancel');
                    break;
            }
        });
    }

    reset() {
        console.log('[Selector] Resetting Player 1 selector');
    }
}

export default PlayerOneSelector;