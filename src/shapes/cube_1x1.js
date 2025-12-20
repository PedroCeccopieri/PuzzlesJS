import { cubeSize } from "../puzzles/Cuboid.js";
import { create_1x1_cube } from "./shapes.js";

export class cube_1x1 {

	constructor(x,y,z) {

		this.x = x
		this.y = y
		this.z = z

		this.rx = 0
		this.ry = 0
		this.rz = 0

		this.r = []

		this.cube = create_1x1_cube()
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
				
		scale(cubeSize)
		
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
