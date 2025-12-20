

export const CUBE_MOVES = Object.freeze(Object.create(null, {
	R: { value: [-1, 1,'x'], enumerable: true }, // direction, layer, axis
	L: { value:	[ 1,-1,'x'], enumerable: true },
	U: { value: [ 1,-1,'y'], enumerable: true },
	D: { value:	[-1, 1,'y'], enumerable: true },
	B: { value: [ 1,-1,'z'], enumerable: true },
	F: { value:	[-1, 1,'z'], enumerable: true },
	M: { value:	[ 0,-1,'x'], enumerable: true },
	E: { value:	[ 0, 1,'y'], enumerable: true },
	S: { value:	[ 0, 1,'z'], enumerable: true },
	x: { value:	[-1, 1,'x'], enumerable: true },
	y: { value:	[ 1,-1,'y'], enumerable: true },
	z: { value:	[-1, 1,'z'], enumerable: true }
}));