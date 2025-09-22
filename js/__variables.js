// Game variables
window.canvas = null;
window.ctx = null;
window.cart = null;
window.landscape = null;
window.camera = null;

window.tickCounter = 0;

window.straightCounter = 0;
window.curveCounter = 0;

window.currentCurveIsPositive = Math.random() < 0.5 ? true : false;;

window.gameState = {
    isPaused:true,	// only changed within gameLoop() based on this.setPaused
	setPaused:true, // set by the pause button, checked in gameLoop()
	cartCurrentOrientation:0, // 0 = pointing up, 90 = facing right, 180 = down, 270 = left. The background should always be moving in the opposite direction of this.
	cartSpeed: 1, // Number of grid cells the cart moves per second
	currentLocationX: 0,
	currentLocationY: 0,
};

// Make variables available globally
export { canvas, ctx, cart, landscape, camera, tickCounter, straightCounter, curveCounter, currentCurveIsPositive, gameState };