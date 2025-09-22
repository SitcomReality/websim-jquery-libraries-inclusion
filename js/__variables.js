// Game variables
let canvas;
let ctx;
let cart;
let landscape;
let camera;

let tickCounter = 0;

let straightCounter = 0;
let curveCounter = 0;

let currentCurveIsPositive = Math.random() < 0.5 ? true : false;;

let gameState = {
    isPaused:true,	// only changed within gameLoop() based on this.setPaused
	setPaused:true, // set by the pause button, checked in gameLoop()
	cartCurrentOrientation:0, // 0 = pointing up, 90 = facing right, 180 = down, 270 = left. The background should always be moving in the opposite direction of this.
	cartSpeed: 1, // Number of grid cells the cart moves per second
	currentLocationX: 0,
	currentLocationY: 0,
};