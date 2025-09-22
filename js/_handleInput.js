document.addEventListener('keydown', function(event) {
  if (event.code === 'ArrowLeft') {
    gameState.cartCurrentOrientation = (gameState.cartCurrentOrientation - 90 + 360) % 360;
  } else if (event.code === 'ArrowRight') {
    gameState.cartCurrentOrientation = (gameState.cartCurrentOrientation + 90) % 360;
  }
});


$('#zoomLevel').change(function() {
    camera.setZoom($("#zoomLevel").val());
	console.log(camera.zoomLevel);
});
$("#cartSizeChange").change(function(){
	cart.changeSize($("#cartSizeChange").val());
});

$("#baseCartSpeed").change(function(){
	setting_baseCartSpeed = $("#baseCartSpeed").val();
});
$("#baseCartSize").change(function(){
	setting_baseCartSize = $("#baseCartSize").val();
	cart.baseHeight = setting_baseCartSize;
	cart.baseWidth = setting_baseCartSize * setting_baseCartWidth;
	
});

$("#gameTicksPerSecond").change(function(){
    setting_gameTicksPerSecond = $("#gameTicksPerSecond").val();
});
$("#cameraZoomMax").change(function(){
    setting_cameraZoomMax = $("#cameraZoomMax").val();
});

$("#baseCartWidth").change(function(){
    setting_baseCartWidth = $("#baseCartWidth").val();
});
$("#gridSize").change(function(){
    setting_gridSize = $("#gridSize").val();
});
$("#generationNoiseLayer1Frequency").change(function(){
    setting_generationNoiseLayer1Frequency = $("#generationNoiseLayer1Frequency").val();
});
$("#generationNoiseLayer1Amplitude").change(function(){
    setting_generationNoiseLayer1Amplitude = $("#generationNoiseLayer1Amplitude").val();
});
$("#generationNoiseLayer1Octaves").change(function(){
    setting_generationNoiseLayer1Octaves = $("#generationNoiseLayer1Octaves").val();
});
$("#generationNoiseLayer1Strength").change(function(){
    setting_generationNoiseLayer1Strength = $("#generationNoiseLayer1Strength").val();
});
$("#generationNoiseLayer2Frequency").change(function(){
    setting_generationNoiseLayer2Frequency = $("#generationNoiseLayer2Frequency").val();
});
$("#generationNoiseLayer2Amplitude").change(function(){
    setting_generationNoiseLayer2Amplitude = $("#generationNoiseLayer2Amplitude").val();
});
$("#generationNoiseLayer2Octaves").change(function(){
    setting_generationNoiseLayer2Octaves = $("#generationNoiseLayer2Octaves").val();
});
$("#generationNoiseLayer2Strength").change(function(){
    setting_generationNoiseLayer2Strength = $("#generationNoiseLayer2Strength").val();
});
$("#generationNoiseLayer2DisplacementX").change(function(){
    setting_generationNoiseLayer2DisplacementX = $("#generationNoiseLayer2DisplacementX").val();
});
$("#generationNoiseLayer2DisplacementY").change(function(){
    setting_generationNoiseLayer2DisplacementY = $("#generationNoiseLayer2DisplacementY").val();
});