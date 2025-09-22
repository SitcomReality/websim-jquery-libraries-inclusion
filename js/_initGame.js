export function initGame() {
  window.canvas = document.getElementById('game-canvas');
  window.ctx = canvas.getContext('2d');
  
  // Set canvas size
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  // Create game objects:
  window.cart = new Cart();
  window.landscape = new Landscape();
  window.camera = new Camera();
  camera.setZoom(70);
  
  // Set initial game state
  gameState.setPaused = false;
  
  $("#zoomLevel").val(camera.zoomLevel);
  
	$("#gameTicksPerSecond").val(setting_gameTicksPerSecond);
	$("#cameraZoomMax").val(setting_cameraZoomMax);
	$("#baseCartSize").val(setting_baseCartSize);
	$("#baseCartWidth").val(setting_baseCartWidth);
	$("#baseCartSpeed").val(setting_baseCartSpeed);
	$("#gridSize").val(setting_gridSize);
  
	$("#generationNoiseLayer1Frequency").val(setting_generationNoiseLayer1Frequency);
	$("#generationNoiseLayer1Amplitude").val(setting_generationNoiseLayer1Amplitude);
	$("#generationNoiseLayer1Octaves").val(setting_generationNoiseLayer1Octaves);
	$("#generationNoiseLayer1Strength").val(setting_generationNoiseLayer1Strength);

	$("#generationNoiseLayer2Frequency").val(setting_generationNoiseLayer2Frequency);
	$("#generationNoiseLayer2Amplitude").val(setting_generationNoiseLayer2Amplitude);
	$("#generationNoiseLayer2Octaves").val(setting_generationNoiseLayer2Octaves);
	$("#generationNoiseLayer2Strength").val(setting_generationNoiseLayer2Strength);

	$("#generationNoiseLayer2DisplacementX").val(setting_generationNoiseLayer2DisplacementX);
	$("#generationNoiseLayer2DisplacementY").val(setting_generationNoiseLayer2DisplacementY);
  
  // Start the game loop
  gameLoop();
}