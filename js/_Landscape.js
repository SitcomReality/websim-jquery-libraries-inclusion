function Landscape() {
  this.grid = [];
  this.gridWidth = setting_cameraZoomMax;
  this.gridHeight = setting_cameraZoomMax;
  this.offsetX = 0;
  this.offsetY = 0;

  this.generateLandscape = function() {
    this.grid = [];
    const cartX = Math.floor(gameState.currentLocationX / setting_gridSize);
    const cartY = Math.floor(gameState.currentLocationY / setting_gridSize);
    const halfGridWidth = Math.floor(this.gridWidth / 2);
    const halfGridHeight = Math.floor(this.gridHeight / 2);

    for (let y = cartY - halfGridHeight; y < cartY + halfGridHeight; y++) {
      for (let x = cartX - halfGridWidth; x < cartX + halfGridWidth; x++) {
        const noiseValue = combinedNoise(x,y);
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
  
  this.generateLandscape = function() {
    this.grid = [];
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

  this.move = function(dx, dy) {
    gameState.currentLocationX += dx;
    gameState.currentLocationY += dy;
    this.generateLandscape();
  };

  this.draw = function() {
    this.grid.forEach(cell => {
      ctx.fillStyle = cell.color;
      ctx.fillRect(
        Math.round(canvas.width / 2 + cell.x * setting_gridSize),
        Math.round(canvas.height / 2 + cell.y * setting_gridSize),
        setting_gridSize,
        setting_gridSize
      );
    });
  };
}