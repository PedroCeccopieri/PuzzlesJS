import { w, h } from "./config.js";
import { createCube, cubeAnglex, cubeAngley, cubeAnglez, allCubes, layers } from "./puzzles/Cuboid.js";
import { drawPuzzle } from "./render/render.js";
import { setAnimating, animateMoves } from "./moves/moveAnimator.js";


export let moves = ["S2", "E2", "M2"]


window.setup = function () {
	setAttributes('antialias', true)
	createCanvas(w,h,WEBGL)

	createCube()
}

window.draw = function () {
	background(100, 100, 100);


	push()

	rotateX(cubeAnglex)
	rotateY(cubeAngley)
	rotateZ(cubeAnglez)

	animateMoves()

	strokeWeight(3)

	drawPuzzle(allCubes)

	pop()

	// cubeAnglex = Math.PI / 180 * frameCount
	// cubeAngley = Math.PI / 180 * frameCount * 0.3
	// cubeAnglez = Math.PI / 180 * frameCount * 0.7

}

window.keyPressed = function () {
	if (key === 'c') {
		pec += 1
	}

	if (key == 'p') {
		cubeAnglex += Math.PI / 180
	}
	if (key == 'o') {
		cubeAnglex -= Math.PI / 180
	}

	if (keyCode === ENTER) {
		pec = 0
	}

	if (key == ' ') {
		setAnimating(true)
	}
}

