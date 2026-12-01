"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    calculateArea() {
        return 0;
    }
}
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * this.radius ** 2;
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
}
console.log(new Circle(5).calculateArea());
console.log(new Rectangle(4, 6).calculateArea());
//# sourceMappingURL=qsn18.js.map