function Cart() {
  this.x = canvas.width / 2;
  this.y = canvas.height / 2;
  this.baseHeight = setting_baseCartSize;
  this.baseWidth = this.baseHeight * setting_baseCartWidth;
  this.color = 'brown';
  
  this.changeSize = function(sizeChange) {
	this.baseHeight = this.baseHeight * sizeChange;
	this.baseWidth = this.baseHeight * setting_baseCartWidth;
  }
  
  this.draw = function() {
    ctx.fillStyle = this.color;
    const scaledWidth = this.baseWidth * (setting_cameraZoomMax / camera.zoomLevel);
    const scaledHeight = this.baseHeight * (setting_cameraZoomMax / camera.zoomLevel);
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    ctx.fillRect(centerX - scaledWidth / 2, centerY - scaledHeight / 2, scaledWidth, scaledHeight);
  };
}