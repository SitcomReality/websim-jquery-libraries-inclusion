function Camera() {
  this.zoomLevel = 1;
  this.setZoom = function(zoomLevel) {
    this.zoomLevel = zoomLevel;
    setting_gridSize = Math.floor(setting_cameraZoomMax / zoomLevel);
    landscape.generateLandscape();
  };
}