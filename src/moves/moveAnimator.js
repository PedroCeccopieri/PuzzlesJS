import { moves } from "../main.js";
import { animationSpeed } from "../config.js";

import { parseMove } from "./moveParser.js";
import { CUBE_MOVES } from "./movesConst.js";

import { mvAng, curAngle, setmvAng, setcurAngle } from "../puzzles/Cuboid.js";
import { n, layers, allCubes } from "../puzzles/Cuboid.js";

let curMove
let mvidx = 0

let animating = false

export function setAnimating(t) {
	animating = t
}

export function animateMoves() {

	if (animating) {

		curMove = parseMove(moves[mvidx])

		if (curMove) {

			setmvAng(Math.PI/2 * curMove.P)
			let mvDirect = curMove.prime
			let axisDirect = CUBE_MOVES[curMove.MV][0]
			let layer = CUBE_MOVES[curMove.MV][1]
			let axs = CUBE_MOVES[curMove.MV][2]
				
			var start, end

			if (curMove.A && curMove.N) {

				if (axisDirect == -1) {
					start = (layers.length - 1) - (curMove.N - 1)
					end = layers.length - curMove.A
				} else if (axisDirect == 1) {
					start = curMove.N -1
					end = curMove.A - 1
				}

			} else if (curMove.A) {

				if (axisDirect == -1) {
					start = layers.length - 1
					end = layers.length - curMove.A
				} else if (axisDirect == 1) {
					start = 0
					end = curMove.A - 1
				}

			} else {

				if (axisDirect == -1) {
					start = end = layers.length - 1
				} else if (axisDirect == 1) {
					start = end = 0
				} else {
					if (n % 2 == 1) {
						start = end = (layers.length - 1)/2
					} else {
						start = end = -1
					}
				}

			}

			if (curAngle < mvAng) {

				setcurAngle(curAngle + Math.PI/animationSpeed)

				if (axisDirect == 1 || axisDirect == 0) {
					for (var i = start; i <= end; i += 1) {
						move(i, axs, curAngle, layer * mvDirect, false)
					}
				}

				if (axisDirect == -1) {
					for (var i = start; i >= end; i -= 1) {
						move(i, axs, curAngle, layer * mvDirect, false)
					}
				}

			} else {

				if (axisDirect == 1 || axisDirect == 0) {
					for (var i = start; i <= end; i += 1) {
						move(i, axs, mvAng, layer * mvDirect, true)
					}
				}

				if (axisDirect == -1) {
					for (var i = start; i >= end; i -= 1) {
						move(i, axs, mvAng, layer * mvDirect, true)
					}
				}

				animating = false
				setcurAngle(0)
				mvidx++

			}

		} else {
			print("MOVE INVALIDO")
			exit()
		}
	}
}

function move(lyr, axis, ang, dir, add) {

	var p

	for (var i = 0; i < allCubes.length; i++) {

		if (axis == 'x') p = allCubes[i].x
		if (axis == 'y') p = allCubes[i].y
		if (axis == 'z') p = allCubes[i].z

		if (p == layers[lyr]) {
			if (add) {
				allCubes[i].addMove(axis, ang * dir)
				allCubes[i].resetd()
				for (var j = 0; j < ang / (Math.PI/2); j++) allCubes[i].rotatePos(axis, dir)
				
			}
			else {
				if (axis == 'x') allCubes[i].moveX(ang * dir)
				if (axis == 'y') allCubes[i].moveY(ang * dir)
				if (axis == 'z') allCubes[i].moveZ(ang * dir)
			}
		}
	}
}
