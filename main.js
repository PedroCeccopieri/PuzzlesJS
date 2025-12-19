
let w = 250
let h = 250
let d = 250

let n = 3

let allCubes = []
let layers = []

let cubeSize = 45/100 * w/n

let cubeAnglex = Math.PI / 180 * -30
let cubeAngley = Math.PI / 180 * 30
let cubeAnglez = Math.PI / 180 * 0
let X = 0
let mvAng

let pec = 10000

let moves = ["2S"]
let curMove
let mvidx = 0
let direct

let animating = false
let speed = 60

const MOVES = Object.freeze(Object.create(null, {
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



function setup() {
	setAttributes('antialias', true)
	createCanvas(w,h,WEBGL)

	createCube()
}

function draw() {
	background(100, 100, 100);


	push()

	rotateX(cubeAnglex)
	rotateY(cubeAngley)
	rotateZ(cubeAnglez)

	animateMoves()

	drawCube()

	pop()

	// cubeAnglex = Math.PI / 180 * frameCount
	// cubeAngley = Math.PI / 180 * frameCount * 0.3
	// cubeAnglez = Math.PI / 180 * frameCount * 0.7

}

function createCube() {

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

	for (var i = 0; i < A.length; i++) allCubes.push(new TinyCube(cubeSize * A[i][0], cubeSize * A[i][1], cubeSize * A[i][2]))
	for (var i = 0; i < n; i++) layers.push(cubeSize * (i-(n-1)/2))
}

function drawCube() {

	for (var i = 0; i < allCubes.length; i++) {
		if (i < pec) {
			allCubes[i].draw()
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

function animateMoves() {

	if (animating) {

		curMove = parseMove(moves[mvidx])

		if (curMove) {

			mvAng = Math.PI/2 * curMove.P
			mvDirect = curMove.prime
			axisDirect = MOVES[curMove.MV][0]
			layer = MOVES[curMove.MV][1]
			axs = MOVES[curMove.MV][2]
				
			var start, end

			if (curMove.A && curMove.N) {

				if (axisDirect == -1) {
					start = (layers.length - 1) - (curMove.N - 1)
					end = layers.length - curMove.A // inclusive
				} else if (axisDirect == 1) {
					start = curMove.N -1
					end = curMove.A - 1 // inclusive
				}

			} else if (curMove.A) {

				if (axisDirect == -1) {
					start = layers.length - 1
					end = layers.length - curMove.A // inclusive
				} else if (axisDirect == 1) {
					start = 0
					end = curMove.A - 1 // inclusive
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

			if (X < mvAng) {

				X += Math.PI/speed

				if (axisDirect == 1 || axisDirect == 0) {
					for (var i = start; i <= end; i += 1) {
						move(i, axs, X, layer * mvDirect, false)
					}
				}

				if (axisDirect == -1) {
					for (var i = start; i >= end; i -= 1) {
						move(i, axs, X, layer * mvDirect, false)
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
				X = 0
				mvidx++

			}

		} else {
			print("MOVE INVALIDO")
			exit()
		}
	}
}

function parseMove(mv) {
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

	// Validações básicas
	if (N !== null && A === null) return false;
	if (N !== null && A !== null && N > A) return false;
	if (A !== null && A > n) return false;

	// Wide move
	if (A !== null && !wide) return false;
	if (A === null && wide) A = 2;

	// Slice moves (M, S, E)
	if (isSlice && hasParams) return false;

	// Cube rotations (x, y, z)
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


function keyPressed() {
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
		animating = true
	}
}

function createTinyCube() {
	beginGeometry();

	push()

	noStroke()

	push();
	fill(0,255,0);
	translate(0,0,cubeSize/2)
	plane(cubeSize);
	pop();

	push();
	fill(0,0,255);
	translate(0,0,-cubeSize/2)
	plane(cubeSize);
	pop();

	push();
	fill(255,255,0);
	translate(0,cubeSize/2,0)
	rotateX(Math.PI/2)
	plane(cubeSize);
	pop();

	push();
	fill(255);
	translate(0,-cubeSize/2,0)
	rotateX(Math.PI/2)
	plane(cubeSize);
	pop();

	push();
	fill(255,0,0);
	translate(cubeSize/2,0,0)
	rotateY(Math.PI/2)
	plane(cubeSize);
	pop();

	push();
	fill(255,150,0);
	translate(-cubeSize/2,0,0)
	rotateY(Math.PI/2)
	plane(cubeSize);
	pop();

	noFill()
	stroke(8)
	box(cubeSize)

	pop()
	
	let shape = endGeometry()

	return shape;
}

class TinyCube {

	constructor(x,y,z) {

		this.x = x
		this.y = y
		this.z = z

		this.rx = 0
		this.ry = 0
		this.rz = 0

		this.r = []

		this.cube = createTinyCube()
	}

	draw() {

		push()

		rotateX(this.rx)
		rotateY(this.ry)
		rotateZ(this.rz)

		translate(this.x,this.y,this.z)

		for (var i = this.r.length-1; i >= 0; i--) {
			if (this.r[i][0] == 'x') rotateX(this.r[i][1])
			if (this.r[i][0] == 'y') rotateY(this.r[i][1])
			if (this.r[i][0] == 'z') rotateZ(this.r[i][1])
		}

		model(this.cube)
		pop()
	}

	moveX(dx) {
		this.rx = dx
	}

	moveY(dy) {
		this.ry = dy
	}

	moveZ(dz) {
		this.rz = dz
	}

	addMove(e, d) {
		this.r.push([e,d])
	}

	resetd() {
		this.rx = 0
		this.ry = 0
		this.rz = 0
	}

	rotatePos(axis, dir) {

		let auxX = this.x;
		let auxY = this.y;
		let auxZ = this.z;

		if (axis === 'x') {
			this.y = -dir * auxZ;
			this.z =	dir * auxY;
		}

		if (axis === 'y') {
			this.x =	dir * auxZ;
			this.z = -dir * auxX;
		}

		if (axis === 'z') {
			this.x = -dir * auxY;
			this.y =	dir * auxX;
		}
	}

}
