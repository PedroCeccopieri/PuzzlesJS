import { pec } from "../config.js";

export function drawPuzzle(pieces) {

	for (var i = 0; i < pieces.length; i++) {
		if (i < pec) {
			pieces[i].draw()
		}
	}
}