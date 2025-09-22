$(function() {
  $('#zoomLevel').change(function() {
      camera.setZoom(parseFloat($("#zoomLevel").val()));
      console.log(camera.zoomLevel);
  });
  $("#cartSizeChange").change(function(){
      cart.changeSize(parseFloat($("#cartSizeChange").val()));
  });
  $("#baseCartSpeed").change(function(){
      setting_baseCartSpeed = parseFloat($("#baseCartSpeed").val());
  });
  $("#baseCartSize").change(function(){
      setting_baseCartSize = parseFloat($("#baseCartSize").val());
      cart.baseHeight = setting_baseCartSize;
      cart.baseWidth = setting_baseCartSize * setting_baseCartWidth;
  });
  $("#gameTicksPerSecond").change(function(){
      setting_gameTicksPerSecond = parseFloat($("#gameTicksPerSecond").val());
  });
  $("#cameraZoomMax").change(function(){
      setting_cameraZoomMax = parseFloat($("#cameraZoomMax").val());
  });
  $("#baseCartWidth").change(function(){
      setting_baseCartWidth = parseFloat($("#baseCartWidth").val());
  });
  $("#gridSize").change(function(){
      setting_gridSize = parseFloat($("#gridSize").val());
  });
  $("#generationNoiseLayer1Frequency").change(function(){
      setting_generationNoiseLayer1Frequency = parseFloat($("#generationNoiseLayer1Frequency").val());
  });
  $("#generationNoiseLayer1Amplitude").change(function(){
      setting_generationNoiseLayer1Amplitude = parseFloat($("#generationNoiseLayer1Amplitude").val());
  });
  $("#generationNoiseLayer1Octaves").change(function(){
      setting_generationNoiseLayer1Octaves = parseInt($("#generationNoiseLayer1Octaves").val(), 10);
  });
  $("#generationNoiseLayer1Strength").change(function(){
      setting_generationNoiseLayer1Strength = parseFloat($("#generationNoiseLayer1Strength").val());
  });
  $("#generationNoiseLayer2Frequency").change(function(){
      setting_generationNoiseLayer2Frequency = parseFloat($("#generationNoiseLayer2Frequency").val());
  });
  $("#generationNoiseLayer2Amplitude").change(function(){
      setting_generationNoiseLayer2Amplitude = parseFloat($("#generationNoiseLayer2Amplitude").val());
  });
  $("#generationNoiseLayer2Octaves").change(function(){
      setting_generationNoiseLayer2Octaves = parseInt($("#generationNoiseLayer2Octaves").val(), 10);
  });
  $("#generationNoiseLayer2Strength").change(function(){
      setting_generationNoiseLayer2Strength = parseFloat($("#generationNoiseLayer2Strength").val());
  });
  $("#generationNoiseLayer2DisplacementX").change(function(){
      setting_generationNoiseLayer2DisplacementX = parseFloat($("#generationNoiseLayer2DisplacementX").val());
  });
  $("#generationNoiseLayer2DisplacementY").change(function(){
      setting_generationNoiseLayer2DisplacementY = parseFloat($("#generationNoiseLayer2DisplacementY").val());
  });
});

document.addEventListener('keydown', function(event) {
  if (event.code === 'ArrowLeft') {
    gameState.cartCurrentOrientation = (gameState.cartCurrentOrientation - 90 + 360) % 360;
  } else if (event.code === 'ArrowRight') {
    gameState.cartCurrentOrientation = (gameState.cartCurrentOrientation + 90) % 360;
  }
});