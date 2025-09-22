function updateCamera() {
  // Check for user input and move the camera accordingly
  if (keyState['ArrowUp']) {
    camera.move('up');
  } else if (keyState['ArrowDown']) {
    camera.move('down');
  } else if (keyState['ArrowLeft']) {
    camera.move('left');
  } else if (keyState['ArrowRight']) {
    camera.move('right');
  }
}