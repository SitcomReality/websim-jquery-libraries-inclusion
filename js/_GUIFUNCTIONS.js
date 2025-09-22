function togglePlayPause() {
	if (gameState.isPaused == false) {
		console.log("trying to pause");
		gameState.setPaused = true;
	}
	if (gameState.isPaused == true) {
		console.log("trying to unpause");
		gameState.setPaused = false;
		gameLoop();
	}
}