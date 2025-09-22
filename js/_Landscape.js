function Landscape() {
  this.grid = [];
  this.gridWidth = typeof setting_cameraZoomMax !== 'undefined' ? setting_cameraZoomMax : 400;
  this.gridHeight = typeof setting_cameraZoomMax !== 'undefined' ? setting_cameraZoomMax : 400;
  this.offsetX = 0;
  this.offsetY = 0;

  this.generateLandscape = function() {
    this.grid = [];
    
    // Check if gameState exists and has the required properties
    if (typeof gameState === 'undefined' || !gameState.currentLocationX || !gameState.currentLocationY) {
      return;
    }

    const halfGridWidth = Math.floor(canvas.width / (2 * setting_gridSize));
    const halfGridHeight = Math.floor(canvas.height / (2 * setting_gridSize));
    for (let y = -halfGridHeight; y <= halfGridHeight; y++) {
      for (let x = -halfGridWidth; x <= halfGridWidth; x++) {
        const worldX = gameState.currentLocationX + x * setting_gridSize;
        const worldY = gameState.currentLocationY + y * setting_gridSize;
        const noiseValue = combinedNoise(worldX, worldY);
        let color;
        if (noiseValue < 0.2) {
          color = '#2b3d26';
        } else if (noiseValue < 0.4) {
          color = '#4a6841';
        } else if (noiseValue < 0.6) {
          color = '#6c9960';
        } else if (noiseValue < 0.8) {
          color = '#8dc67d';
        } else {
          color = '#b7fca4';
        }
        this.grid.push({ x, y, color });
      }
    }
  };

  // Initialize with default values if gameState not available
  if (typeof gameState !== 'undefined' && gameState.currentLocationX && gameState.currentLocationY) {
    this.generateLandscape();
  }
}