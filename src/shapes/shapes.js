
export function create_1x1_cube() {
	beginGeometry();

	push()

	noStroke()

	push();
	fill(0,255,0);
	translate(0,0,1/2)
	plane(1);
	pop();

	push();
	fill(0,0,255);
	translate(0,0,-1/2)
	plane(1);
	pop();

	push();
	fill(255,255,0);
	translate(0,1/2,0)
	rotateX(Math.PI/2)
	plane(1);
	pop();

	push();
	fill(255);
	translate(0,-1/2,0)
	rotateX(Math.PI/2)
	plane(1);
	pop();

	push();
	fill(255,0,0);
	translate(1/2,0,0)
	rotateY(Math.PI/2)
	plane(1);
	pop();

	push();
	fill(255,150,0);
	translate(-1/2,0,0)
	rotateY(Math.PI/2)
	plane(1);
	pop();

	noFill()
	stroke(0)
	box(1)

	pop()
	
	let shape = endGeometry()

	return shape;
}