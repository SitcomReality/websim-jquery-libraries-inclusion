
function gameLoop() {
	if (gameState.setPaused === true) {
		gameState.isPaused = true;
		return;
	}
	if (gameState.setPaused === false) {
		gameState.isPaused = false;
	}
	
	// Clear the canvas
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	
	// Update game state based on cart orientation
	const radians = gameState.cartCurrentOrientation * Math.PI / 180;
	const dx = Math.cos(radians) * setting_baseCartSpeed;
	const dy = Math.sin(radians) * setting_baseCartSpeed;

	tickCounter++;
	if (tickCounter > 9999) {
		tickCounter = 0;
	}
	
	if (Math.random() < 0.1) {
		// maintain direction
		straightCounter++;
	}
	else {
		if (curveCounter < 120) {
			curveCounter++;
		}
		
		
		if (Math.random() < 0.5) {
			gameState.cartCurrentOrientation++;
		}
		else {
			gameState.cartCurrentOrientation--;
		}
	}
	
	if (gameState.cartCurrentOrientation > 359) {
		gameState.cartCurrentOrientation = 0;
	}
	if (gameState.cartCurrentOrientation < 0) {
		gameState.cartCurrentOrientation = 359;
	}
	
	// Draw the game
		//console.time('Total Execution Time');
	
		//console.time('landscape.move(dx, dy)');
	landscape.move(dx, dy);
		//console.timeEnd('landscape.move(dx, dy)');
	
		//console.time('camera.update()');
	//camera.update();
		//console.timeEnd('camera.update()');

		//console.time('landscape.draw()');
	landscape.draw();
		//console.timeEnd('landscape.draw()');
	
		//console.time('cart.draw()');
	cart.draw();
		//console.timeEnd('cart.draw()');
	
		//console.timeEnd('Total Execution Time');
	
	// Request the next animation frame
	//requestAnimationFrame(gameLoop);
	setTimeout(gameLoop, 1000 / setting_gameTicksPerSecond);
	
}