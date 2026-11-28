class Shape {
  constructor(name) { this.name = name; }
  area() { return 0; }
  toString() { return this.name + ": " + this.area().toFixed(2); }
}
class Circle extends Shape {
  constructor(r) { super("Circle"); this.r = r; }
  area() { return Math.PI * this.r * this.r; }
}
class Rect extends Shape {
  constructor(w, h) { super("Rectangle"); this.w = w; this.h = h; }
  area() { return this.w * this.h; }
}
class Square extends Rect {
  constructor(s) { super(s, s); this.name = "Square"; }
}
class Triangle extends Shape {
  constructor(a, b, c) { super("Triangle"); this.a = a; this.b = b; this.c = c; }
  area() {
    const s = (this.a + this.b + this.c) / 2;
    return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c));
  }
}
function describeShapes(specs) {
  const shapes = specs.map((line) => {
    const [kind, ...nums] = line.split(" ");
    const n = nums.map(Number);
    if (kind === "circle") return new Circle(n[0]);
    if (kind === "rect") return new Rect(n[0], n[1]);
    if (kind === "square") return new Square(n[0]);
    return new Triangle(n[0], n[1], n[2]);
  });
  const total = shapes.reduce((sum, s) => sum + Number(s.area().toFixed(2)), 0);
  return [...shapes.map(String), "Total: " + total.toFixed(2)];
}
