import { w } from "../config.js";
import { cube_1x1 } from "../shapes/cube_1x1.js";


export let n = 3
export let cubeSize = 45/100 * w/n

export let allCubes = []
export let layers = []

export let cubeAnglex = Math.PI / 180 * -30
export let cubeAngley = Math.PI / 180 * 30
export let cubeAnglez = Math.PI / 180 * 0
export let curAngle = 0
export let mvAng = 0

export function setmvAng(t) {
	mvAng = t
}

export function setcurAngle(t) {
	curAngle = t
}

export function createCube() {

	var A = []
	var B = []

	for (var dx = 0; dx < n; dx++) {
		for (var dy = 0; dy < n; dy++) {
			for (var dz = 0; dz < n; dz++) {
				A.push([(dx-(n-1)/2), (dy-(n-1)/2), (dz-(n-1)/2)])
			}
		}
	}

	for (var dx = 0; dx < (n-2); dx++) {
		for (var dy = 0; dy < (n-2); dy++) {
			for (var dz = 0; dz < (n-2); dz++) {
				B.push([(dx-((n-2)-1)/2), (dy-((n-2)-1)/2), (dz-((n-2)-1)/2)])
			}
		}
	}

	A = A.filter(a => !B.some(b => a[0] === b[0] && a[1] === b[1] && a[2] === b[2]))

	for (var i = 0; i < A.length; i++) allCubes.push(new cube_1x1(cubeSize * A[i][0], cubeSize * A[i][1], cubeSize * A[i][2]))
	for (var i = 0; i < n; i++) layers.push(cubeSize * (i-(n-1)/2))
}