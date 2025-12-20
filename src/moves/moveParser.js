import { n } from "../puzzles/Cuboid.js";

export function parseMove(mv) { // cube move

	const regex = /^(?:(\d+)-)?(\d+)?([RLUDFBMSExyz])w?(\d+)?'?$/;
	const match = mv.match(regex);

	if (!match) return false;

	let N = match[1] ? parseInt(match[1], 10) : null;
	let A = match[2] ? parseInt(match[2], 10) : null;
	let MV = match[3];
	let wide = mv.includes('w');
	let P = match[4] ? parseInt(match[4], 10) : 1;
	let prime = mv.endsWith("'") ? -1 : 1;

	const hasParams = N !== null || A !== null || wide;
	const isSlice = ['M', 'S', 'E'].includes(MV);
	const isRotation = ['x', 'y', 'z'].includes(MV);

	if (N !== null && A === null) return false;
	if (N !== null && A !== null && N > A) return false;
	if (A !== null && A > n) return false;

	if (A !== null && !wide) return false;
	if (A === null && wide) A = 2;

	if (isSlice && hasParams) return false;

	if (isRotation) {
		if (hasParams) return false;
		A = n;
	}

	return {
		N,
		A,
		MV,
		wide,
		P,
		prime
	};
}